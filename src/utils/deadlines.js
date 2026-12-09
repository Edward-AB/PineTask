/**
 * Check the dates of a deadline. The start date is required and can never be later
 * than the due date. Returns an error message, or null when the dates are valid.
 */
export function validateDeadlineDates(startDate, dueDate) {
  if (!startDate) return 'Choose a start date.';
  if (!dueDate) return 'Choose a due date.';
  if (startDate > dueDate) return 'The start date cannot be after the due date.';
  return null;
}
