import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Fires once when the last open task of a day is ticked off.
 * Opening a day that is already complete does not celebrate again.
 */
export default function useCelebration(dayTasks, dayKey, ready = true) {
  const [celebrating, setCelebrating] = useState(false);
  const last = useRef({ dayKey: null, allDone: null });

  useEffect(() => {
    if (!ready) return;
    const allDone = dayTasks.length > 0 && dayTasks.every((t) => t.done);
    const prev = last.current;
    if (prev.dayKey === dayKey && prev.allDone === false && allDone) setCelebrating(true);
    last.current = { dayKey, allDone };
  }, [dayTasks, dayKey, ready]);

  const dismiss = useCallback(() => setCelebrating(false), []);

  return { celebrating, dismiss };
}
