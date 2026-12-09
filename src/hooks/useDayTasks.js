import { useCallback, useEffect, useRef, useState } from 'react';
import * as tasksApi from '../api/tasks.js';
import { createCache } from '../api/cache.js';
import { addDays, dateKey, parseDate } from '../utils/dates.js';
import { useToast } from './useToast.js';

const cache = createCache();
let tempId = 0;
const isTemp = (id) => String(id).startsWith('tmp-');

/**
 * Tasks for a date range, with optimistic mutations.
 *
 * Every mutation has the shape (id, changes): it updates the list at once, then
 * reconciles with the row the server returns. If the request fails the task goes back
 * to how it was and a toast explains why.
 */
export default function useDayTasks(from, to) {
  const { showToast } = useToast();
  const key = `${from}:${to}`;
  const [tasks, setTasks] = useState(() => cache.get(key) || []);
  const [loading, setLoading] = useState(() => !cache.has(key));

  // The ref is the source of truth for mutations, so callbacks stay stable and never
  // work from a stale list.
  const listRef = useRef(tasks);
  const keyRef = useRef(key);
  const seqRef = useRef({}); // per-task counter: only the latest request reconciles
  const inFlight = useRef(0);

  const apply = useCallback((updater) => {
    const next = updater(listRef.current);
    listRef.current = next;
    cache.set(keyRef.current, next);
    setTasks(next);
  }, []);

  useEffect(() => {
    let cancelled = false;
    keyRef.current = key;
    const cached = cache.get(key);
    listRef.current = cached || [];
    setTasks(listRef.current);
    setLoading(!cached);

    tasksApi
      .listTasks(from, to)
      .then((list) => {
        // A response that lands mid-mutation would undo the optimistic state.
        if (cancelled || inFlight.current > 0) return;
        apply(() => list);
      })
      .catch(() => {
        if (!cancelled) showToast('Could not load your tasks. Check your connection.', 'error');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [key, from, to, apply, showToast]);

  const update = useCallback(
    async (id, changes) => {
      const before = listRef.current.find((t) => t.id === id);
      if (!before || isTemp(id)) return;
      const seq = (seqRef.current[id] = (seqRef.current[id] || 0) + 1);
      const isLatest = () => seqRef.current[id] === seq;

      apply((list) => list.map((t) => (t.id === id ? { ...t, ...changes } : t)));
      inFlight.current += 1;
      try {
        const saved = await tasksApi.updateTask(id, changes);
        if (isLatest()) {
          // The PATCH response has no team info, so keep what the list already knows.
          apply((list) => list.map((t) => (t.id === id ? { ...saved, team: t.team } : t)));
        }
      } catch (err) {
        if (isLatest()) apply((list) => list.map((t) => (t.id === id ? before : t)));
        showToast(`Could not save "${before.text}". Your change was undone.`, 'error');
      } finally {
        inFlight.current -= 1;
      }
    },
    [apply, showToast],
  );

  const add = useCallback(
    async (task, { teamId } = {}) => {
      const placeholder = {
        note: '',
        slot: null,
        done: false,
        priority: null,
        colorId: 'white',
        deadlineId: null,
        projectId: null,
        team: null,
        ...task,
        id: `tmp-${++tempId}`,
        createdAt: Date.now(),
      };
      apply((list) => [...list, placeholder]);
      inFlight.current += 1;
      try {
        const saved = await tasksApi.createTask(task);
        apply((list) => list.map((t) => (t.id === placeholder.id ? saved : t)));
        if (teamId) {
          tasksApi
            .assignTaskToTeam(saved.id, teamId)
            .catch(() =>
              showToast('Task added, but it could not be assigned to the team.', 'error'),
            );
        }
        return saved;
      } catch (err) {
        apply((list) => list.filter((t) => t.id !== placeholder.id));
        showToast(`Could not add "${task.text}".`, 'error');
        return null;
      } finally {
        inFlight.current -= 1;
      }
    },
    [apply, showToast],
  );

  const remove = useCallback(
    async (id) => {
      const index = listRef.current.findIndex((t) => t.id === id);
      if (index === -1 || isTemp(id)) return;
      const before = listRef.current[index];
      apply((list) => list.filter((t) => t.id !== id));
      inFlight.current += 1;
      try {
        await tasksApi.deleteTask(id);
      } catch (err) {
        apply((list) => [...list.slice(0, index), before, ...list.slice(index)]);
        showToast(`Could not delete "${before.text}".`, 'error');
      } finally {
        inFlight.current -= 1;
      }
    },
    [apply, showToast],
  );

  const toggle = useCallback(
    (id) => {
      const task = listRef.current.find((t) => t.id === id);
      if (task) update(id, { done: !task.done });
    },
    [update],
  );

  const schedule = useCallback((id, slot, date) => update(id, { slot, date }), [update]);
  const unschedule = useCallback((id) => update(id, { slot: null }), [update]);

  const moveToNextDay = useCallback(
    (id) => {
      const task = listRef.current.find((t) => t.id === id);
      if (!task) return;
      update(id, { date: dateKey(addDays(parseDate(task.date), 1)), slot: null });
    },
    [update],
  );

  /** A deleted deadline is cleared from its tasks by the database; mirror that locally. */
  const detachDeadline = useCallback(
    (deadlineId) => {
      apply((list) =>
        list.map((t) => (t.deadlineId === deadlineId ? { ...t, deadlineId: null } : t)),
      );
    },
    [apply],
  );

  return {
    tasks,
    loading,
    add,
    update,
    remove,
    toggle,
    schedule,
    unschedule,
    moveToNextDay,
    detachDeadline,
  };
}
