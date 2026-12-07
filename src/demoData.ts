import { analyzeIssue } from './decisionEngine';
import type { Report, ReportFormValues, Status } from './types';

/**
 * Builds a full report object (runs the decision engine) from form values.
 * Used by both the demo-data seeder and the submit flow.
 */
export function buildReport(
  id: string,
  values: ReportFormValues,
  status: Status,
  createdAt: string,
): Report {
  // Validation guarantees urgency is one of the three allowed values
  // by the time this is called, so the cast is safe.
  const analysis = analyzeIssue({
    category: values.category,
    urgency: values.urgency as Report['urgency'],
    description: values.description,
  });

  return {
    id,
    name: values.name.trim(),
    title: values.title.trim(),
    category: values.category,
    urgency: values.urgency as Report['urgency'],
    description: values.description.trim(),
    building: values.building,
    room: values.room.trim(),
    department: analysis.department,
    priority: analysis.priority,
    action: analysis.action,
    reasons: analysis.reasons,
    status,
    createdAt,
  };
}

const PREFIX = 'CF-2025-';

/**
 * 8 realistic sample reports. Seeded on first visit and restored by
 * the "Reset demo data" button.
 */
export function buildDemoData(): Report[] {
  const mk = (
    num: number,
    name: string,
    title: string,
    category: string,
    urgency: Report['urgency'],
    description: string,
    building: string,
    room: string,
    status: Status,
    createdAt: string,
  ) =>
    buildReport(
      PREFIX + String(num).padStart(3, '0'),
      { name, title, category, urgency, description, building, room },
      status,
      createdAt,
    );

  return [
    mk(1, 'Priya Sharma', 'Projector not turning on in lecture hall',
      'IT / Network', 'Medium',
      'The ceiling projector in room 204 does not power on at all. Classes are being moved to other rooms.',
      'Academic Block A', 'Room 204', 'In Progress', '2025-11-24T09:15:00.000Z'),

    mk(2, 'Rahul Verma', 'Sparking from power socket near bench',
      'Electrical', 'High',
      'There are sparks coming from the wall socket next to the window bench. Smells like burning. This is dangerous.',
      'Library', 'Ground floor', 'Pending', '2025-11-25T14:40:00.000Z'),

    mk(3, 'Aisha Khan', 'Water leaking from ceiling in corridor',
      'Plumbing', 'High',
      'Water is dripping from the ceiling tile near the staircase and the floor is slippery. Leakage is getting worse each day.',
      'Academic Block B', '2nd floor corridor', 'Pending', '2025-11-26T11:05:00.000Z'),

    mk(4, 'Vikram Singh', 'Broken bench in reading area',
      'Furniture', 'Low',
      'One of the wooden benches has a loose leg and the surface is splintered. Students can still use the other benches.',
      'Library', 'Reading area', 'Resolved', '2025-11-20T10:30:00.000Z'),

    mk(5, 'Sneha Patel', 'Wi-Fi keeps disconnecting in hostel rooms',
      'IT / Network', 'High',
      'The Wi-Fi drops every few minutes in the evening when everyone is streaming lectures. Very hard to attend online classes.',
      'Hostel Block 1', 'Room 112', 'In Progress', '2025-11-27T19:20:00.000Z'),

    mk(6, 'Arjun Nair', 'Overflowing dustbins in cafeteria',
      'Cleanliness', 'Medium',
      'The bins near the exit have not been emptied for two days and the smell is spreading to the seating area.',
      'Cafeteria', 'Near exit', 'Pending', '2025-11-28T13:00:00.000Z'),

    mk(7, 'Meera Iyer', 'Cracked window pane in lab',
      'Safety', 'Medium',
      'A window pane in the chemistry lab is cracked and there are small pieces of broken glass on the sill.',
      'Academic Block B', 'Lab 305', 'Resolved', '2025-11-18T15:45:00.000Z'),

    mk(8, 'Karan Mehta', 'Fan making loud noise and stopped rotating',
      'Electrical', 'Low',
      'The ceiling fan wobbles, makes a grinding noise and has stopped rotating properly.',
      'Hostel Block 2', 'Room 208', 'Pending', '2025-11-29T08:10:00.000Z'),
  ];
}
