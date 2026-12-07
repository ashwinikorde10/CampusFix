import {
  ACTION_MAP,
  DEPARTMENT_MAP,
  SAFETY_KEYWORDS,
  type Analysis,
  type Priority,
  type Urgency,
} from './types';

/**
 * CampusFix decision engine — rule-based, deterministic, no external AI.
 *
 *   department <- category
 *   priority   <- urgency + category risk + safety keywords in description
 *   action     <- category (escalated if a safety risk was found)
 *
 * Returns the result plus human-readable reasons so students can see
 * exactly WHY a priority was chosen.
 */
export function analyzeIssue(input: {
  category: string;
  urgency: Urgency;
  description: string;
}): Analysis {
  const { category, urgency, description } = input;
  const lowerDesc = description.toLowerCase();
  const reasons: string[] = [];

  // Department straight from the category.
  const department = DEPARTMENT_MAP[category] ?? DEPARTMENT_MAP['Other'];

  // Look for safety-risk words in the description.
  const safetyHits = SAFETY_KEYWORDS.filter((word) =>
    new RegExp('\\b' + word + '\\b').test(lowerDesc),
  );
  const hasSafetyRisk = safetyHits.length > 0;

  // Categories that are risky even at moderate urgency.
  const riskyCategories = ['Electrical', 'Safety', 'Plumbing'];
  const isRiskyCategory = riskyCategories.includes(category);

  const urgencyScore = { Low: 1, Medium: 2, High: 3 }[urgency] ?? 1;

  let priority: Priority;
  if (hasSafetyRisk) {
    priority = 'Emergency';
    reasons.push(
      `Safety risk detected in your description ("${safetyHits[0]}"), so this was marked Emergency.`,
    );
  } else if (urgencyScore >= 3 && isRiskyCategory) {
    priority = 'Emergency';
    reasons.push(
      `You marked this High urgency and ${category} problems can escalate quickly, so this was marked Emergency.`,
    );
  } else if (urgencyScore >= 3) {
    priority = 'High';
    reasons.push('You marked this High urgency, which maps to High priority.');
  } else if (urgencyScore === 2 && isRiskyCategory) {
    priority = 'High';
    reasons.push(
      `${category} issues can affect many students, so Medium urgency was raised to High priority.`,
    );
  } else if (urgencyScore === 2) {
    priority = 'Medium';
    reasons.push('You marked this Medium urgency, which maps to Medium priority.');
  } else {
    priority = 'Low';
    reasons.push(
      'You marked this Low urgency, and the category is not high-risk, so this stays Low priority.',
    );
  }

  reasons.push(`Routed to ${department} because it handles "${category}" issues.`);

  let action = ACTION_MAP[category] ?? ACTION_MAP['Other'];
  if (hasSafetyRisk) {
    action = 'Immediate attention required: ' + action;
  }

  return { department, priority, action, reasons };
}
