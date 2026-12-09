/**
 * Shared drag state for moving tasks between the task list and the day schedule.
 * Browsers hide the drag payload until drop, so the dragged task is kept here for
 * the ghost preview to read while the drag is in progress.
 */
let dragged = null;

/** Start dragging a task. `grabOffset` is how many slots below its top it was grabbed. */
export function beginTaskDrag(event, task, color, grabOffset = 0) {
  dragged = { task, grabOffset };
  event.dataTransfer.setData('text/plain', task.id);
  event.dataTransfer.effectAllowed = 'move';
  setDragImage(event, task.text, color);
}

export function getDraggedTask() {
  return dragged;
}

export function endTaskDrag() {
  dragged = null;
}

/** A small pill with the task's text and colour follows the cursor, as in v1. */
function setDragImage(event, text, color) {
  const el = document.createElement('div');
  el.style.cssText = [
    'position:absolute',
    'top:-999px',
    'padding:4px 10px',
    `background:${color.bg}`,
    `border:1px solid ${color.border}`,
    'border-radius:8px',
    'font-size:12px',
    `color:${color.text}`,
    'white-space:nowrap',
    'max-width:180px',
    'overflow:hidden',
    'text-overflow:ellipsis',
  ].join(';');
  el.textContent = text;
  document.body.appendChild(el);
  event.dataTransfer.setDragImage(el, 0, 0);
  setTimeout(() => el.remove(), 0);
}
