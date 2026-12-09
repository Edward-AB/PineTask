import { useCallback, useRef, useState } from 'react';
import { SLOT_HEIGHT, TOTAL_SLOTS } from '../constants/index.js';
import { getDraggedTask, endTaskDrag } from '../utils/taskDrag.js';

/**
 * Drag-and-drop and resize logic for the day schedule.
 *
 * - `ghost` is where a dragged task would land ({ slot, task }), or null.
 * - `resizing` is the live preview of a resize ({ id, slot, duration }), or null.
 *   Nothing is saved until the mouse is released, so one resize is one request.
 */
export default function useScheduleDrag({ scrollRef, onSchedule, onUpdate }) {
  const [ghost, setGhost] = useState(null);
  const [resizing, setResizing] = useState(null);
  const callbacks = useRef({ onSchedule, onUpdate });
  callbacks.current = { onSchedule, onUpdate };

  /** The slot under the pointer, accounting for scroll. */
  const slotAt = useCallback(
    (event) => {
      const el = scrollRef.current;
      if (!el) return 0;
      const y = event.clientY - el.getBoundingClientRect().top + el.scrollTop;
      return Math.max(0, Math.min(Math.floor(y / SLOT_HEIGHT), TOTAL_SLOTS - 1));
    },
    [scrollRef],
  );

  const targetSlot = useCallback(
    (event) => Math.max(0, slotAt(event) - (getDraggedTask()?.grabOffset || 0)),
    [slotAt],
  );

  const onDragOver = useCallback(
    (event) => {
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
      const dragged = getDraggedTask();
      if (!dragged) return;
      const slot = targetSlot(event);
      // dragover fires continuously: only re-render when the target slot changes.
      setGhost((g) => (g && g.slot === slot ? g : { slot, task: dragged.task }));
    },
    [targetSlot],
  );

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const taskId = getDraggedTask()?.task.id || event.dataTransfer.getData('text/plain');
      if (taskId) callbacks.current.onSchedule(taskId, targetSlot(event));
      setGhost(null);
      endTaskDrag();
    },
    [targetSlot],
  );

  const onDragLeave = useCallback(
    (event) => {
      if (!scrollRef.current?.contains(event.relatedTarget)) setGhost(null);
    },
    [scrollRef],
  );

  const onDragEnd = useCallback(() => {
    setGhost(null);
    endTaskDrag();
  }, []);

  /** Begin resizing from the 'top' or 'bottom' edge of a task. */
  const startResize = useCallback((event, task, edge) => {
    event.preventDefault();
    event.stopPropagation();
    const startY = event.clientY;
    const startSlot = task.slot;
    const startDuration = task.duration;
    let next = { id: task.id, slot: startSlot, duration: startDuration };

    const onMove = (ev) => {
      const delta = Math.round((ev.clientY - startY) / SLOT_HEIGHT);
      let slot = startSlot;
      let duration;
      if (edge === 'top') {
        // The bottom edge stays put: the start moves and the duration absorbs it.
        const clamped = Math.max(-startSlot, Math.min(delta, startDuration - 1));
        slot = startSlot + clamped;
        duration = startDuration - clamped;
      } else {
        duration = Math.max(1, Math.min(startDuration + delta, TOTAL_SLOTS - startSlot));
      }
      if (slot === next.slot && duration === next.duration) return;
      next = { id: task.id, slot, duration };
      setResizing(next);
    };

    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      setResizing(null);
      const changes = {};
      if (next.slot !== startSlot) changes.slot = next.slot;
      if (next.duration !== startDuration) changes.duration = next.duration;
      if (Object.keys(changes).length > 0) callbacks.current.onUpdate(task.id, changes);
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }, []);

  return {
    ghost,
    resizing,
    slotAt,
    dropZoneProps: { onDragOver, onDrop, onDragLeave },
    onDragEnd,
    startResize,
  };
}
