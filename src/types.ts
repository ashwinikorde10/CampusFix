/**
 * CampusFix shared types and constants.
 */

export type Priority = 'Low' | 'Medium' | 'High' | 'Emergency';
export type Status = 'Pending' | 'In Progress' | 'Resolved';
export type Urgency = 'Low' | 'Medium' | 'High';

export const STATUSES: Status[] = ['Pending', 'In Progress', 'Resolved'];
export const URGENCIES: Urgency[] = ['Low', 'Medium', 'High'];

export const CATEGORIES = [
  'Electrical',
  'Furniture',
  'IT / Network',
  'Plumbing',
  'Cleanliness',
  'Safety',
  'Other',
] as const;

export const BUILDINGS = [
  'Academic Block A',
  'Academic Block B',
  'Library',
  'Hostel Block 1',
  'Hostel Block 2',
  'Cafeteria',
  'Sports Complex',
  'Admin Block',
] as const;

export interface Report {
  id: string;
  name: string;
  title: string;
  category: string;
  urgency: Urgency;
  description: string;
  building: string;
  room: string;
  department: string;
  priority: Priority;
  action: string;
  reasons: string[];
  status: Status;
  createdAt: string;
}

/** What the decision engine returns before a report is saved. */
export interface Analysis {
  department: string;
  priority: Priority;
  action: string;
  reasons: string[];
}

export interface ReportFormValues {
  name: string;
  title: string;
  category: string;
  urgency: string;
  description: string;
  building: string;
  room: string;
}

/** Which department handles each category of problem. */
export const DEPARTMENT_MAP: Record<string, string> = {
  'Electrical': 'Electrical Maintenance Dept',
  'Furniture': 'Furniture & Infrastructure Cell',
  'IT / Network': 'IT Services & Network Cell',
  'Plumbing': 'Plumbing & Water Works Dept',
  'Cleanliness': 'Housekeeping & Sanitation Dept',
  'Safety': 'Campus Safety Office',
  'Other': 'General Administration Office',
};

/** Recommended next step for each category. */
export const ACTION_MAP: Record<string, string> = {
  'Electrical': 'Send an electrician to inspect and repair the faulty point.',
  'Furniture': 'Raise a repair/replacement work order with the carpentry cell.',
  'IT / Network': 'Log a ticket with the network team to reset/repair the access point.',
  'Plumbing': 'Dispatch a plumber and arrange water shut-off if leakage is severe.',
  'Cleanliness': 'Schedule a cleaning crew visit within the next working day.',
  'Safety': 'Notify the campus safety office and cordon off the area immediately.',
  'Other': 'Forward to the General Administration Office for review.',
};

/** Words in the description that suggest a safety risk and force escalation. */
export const SAFETY_KEYWORDS = [
  'spark', 'sparks', 'sparking', 'smoke', 'fire', 'burn', 'burning smell',
  'gas leak', 'gas smell', 'shock', 'exposed wire', 'exposed wiring',
  'short circuit', 'electrocute', 'leakage on floor', 'collapsed', 'collapse',
  'falling', 'broken glass', 'sewage', 'contaminated',
];
