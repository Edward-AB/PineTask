import { useLayoutEffect, useRef } from 'react';

const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

/**
 * Animate list items to their new place when the order changes (FLIP).
 * Items are the descendants of `containerRef` carrying `data-task-id`. Each one
 * slides from where it was to where it is now; a new item fades in.
 */
export default function useFlipList(containerRef, duration = 180) {
  const previous = useRef(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const tops = new Map();
    const animate = previous.current !== null && !prefersReducedMotion();

    container.querySelectorAll('[data-task-id]').forEach((el) => {
      const id = el.dataset.taskId;
      const top = el.offsetTop;
      tops.set(id, top);
      if (!animate || !el.animate) return;
      const before = previous.current.get(id);
      if (before === undefined) {
        el.animate([{ opacity: 0 }, { opacity: 1 }], { duration, easing: 'ease' });
      } else if (before !== top) {
        el.animate([{ transform: `translateY(${before - top}px)` }, { transform: 'none' }], {
          duration,
          easing: 'ease',
        });
      }
    });
    previous.current = tops;
  });
}
