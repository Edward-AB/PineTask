/**
 * Order tasks for the task list: open tasks first, completed tasks at the bottom.
 * Within each group, scheduled tasks go by start time and unscheduled tasks keep
 * the order they were given in (creation order).
 */
export function sortForList(tasks, { bySlot = false } = {}) {
  return tasks
    .map((task, index) => ({ task, index }))
    .sort((a, b) => {
      if (a.task.done !== b.task.done) return a.task.done ? 1 : -1;
      if (bySlot && a.task.slot !== b.task.slot) return a.task.slot - b.task.slot;
      return a.index - b.index;
    })
    .map(({ task }) => task);
}
