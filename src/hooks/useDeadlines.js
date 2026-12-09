import { useCallback, useEffect, useRef, useState } from 'react';
import * as deadlinesApi from '../api/deadlines.js';
import { createCache } from '../api/cache.js';
import { useToast } from './useToast.js';

const cache = createCache();
const KEY = 'all';
const byDueDate = (a, b) => (a.dueDate || '').localeCompare(b.dueDate || '');

/** The user's deadlines. Mutations update local state; nothing triggers a full refetch. */
export default function useDeadlines() {
  const { showToast } = useToast();
  const [deadlines, setDeadlines] = useState(() => cache.get(KEY) || []);
  const [loading, setLoading] = useState(() => !cache.has(KEY));
  const listRef = useRef(deadlines);

  const apply = useCallback((updater) => {
    const next = [...updater(listRef.current)].sort(byDueDate);
    listRef.current = next;
    cache.set(KEY, next);
    setDeadlines(next);
  }, []);

  useEffect(() => {
    let cancelled = false;
    deadlinesApi
      .listDeadlines()
      .then((list) => !cancelled && apply(() => list))
      .catch(() => !cancelled && showToast('Could not load your deadlines.', 'error'))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [apply, showToast]);

  /** Not optimistic: tasks link to the real id, so wait for the server to assign it. */
  const add = useCallback(
    async (deadline) => {
      try {
        const saved = await deadlinesApi.createDeadline(deadline);
        apply((list) => [...list, saved]);
        return saved;
      } catch (err) {
        showToast(err?.message || `Could not add "${deadline.title}".`, 'error');
        return null;
      }
    },
    [apply, showToast],
  );

  const update = useCallback(
    async (id, changes) => {
      const before = listRef.current.find((d) => d.id === id);
      if (!before) return;
      apply((list) => list.map((d) => (d.id === id ? { ...d, ...changes } : d)));
      try {
        const saved = await deadlinesApi.updateDeadline(id, changes);
        apply((list) => list.map((d) => (d.id === id ? saved : d)));
      } catch (err) {
        apply((list) => list.map((d) => (d.id === id ? before : d)));
        showToast(`Could not save "${before.title}". Your change was undone.`, 'error');
      }
    },
    [apply, showToast],
  );

  const remove = useCallback(
    async (id) => {
      const before = listRef.current.find((d) => d.id === id);
      if (!before) return false;
      apply((list) => list.filter((d) => d.id !== id));
      try {
        await deadlinesApi.deleteDeadline(id);
        return true;
      } catch (err) {
        apply((list) => [...list, before]);
        showToast(`Could not delete "${before.title}".`, 'error');
        return false;
      }
    },
    [apply, showToast],
  );

  return { deadlines, loading, add, update, remove };
}
