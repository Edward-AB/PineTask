import { useCallback, useEffect, useState } from 'react';
import * as dayNotesApi from '../api/dayNotes.js';
import { createCache } from '../api/cache.js';
import { useToast } from './useToast.js';

const cache = createCache();

/** The free-text note for one day. */
export default function useDayNote(date) {
  const { showToast } = useToast();
  const [note, setNote] = useState(() => cache.get(date) ?? '');

  useEffect(() => {
    let cancelled = false;
    setNote(cache.get(date) ?? '');
    dayNotesApi
      .getDayNote(date)
      .then((content) => {
        cache.set(date, content);
        if (!cancelled) setNote(content);
      })
      .catch(() => {
        if (!cancelled) showToast('Could not load the day note.', 'error');
      });
    return () => {
      cancelled = true;
    };
  }, [date, showToast]);

  const save = useCallback(
    async (content) => {
      const before = cache.get(date) ?? '';
      cache.set(date, content);
      setNote(content);
      try {
        await dayNotesApi.saveDayNote(date, content);
      } catch (err) {
        cache.set(date, before);
        showToast('Could not save the day note. Your text is still in the box.', 'error');
      }
    },
    [date, showToast],
  );

  return { note, save };
}
