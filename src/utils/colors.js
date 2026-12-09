/** The palette entry for a deadline. */
export function getDeadlineColor(deadline, theme) {
  return theme.deadline[(deadline?.colorIdx ?? 0) % theme.deadline.length];
}

/**
 * The palette entry a task is drawn with, everywhere it appears.
 * A linked deadline's colour wins over the task's own colour.
 */
export function getTaskColor(task, deadlines, theme) {
  if (task.deadlineId) {
    const deadline = deadlines?.find((d) => d.id === task.deadlineId);
    if (deadline) return getDeadlineColor(deadline, theme);
  }
  return theme.taskColor.find((c) => c.id === task.colorId) || theme.taskColor[0];
}
