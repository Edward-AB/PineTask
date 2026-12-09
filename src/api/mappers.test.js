import { describe, it, expect } from 'vitest';
import {
  taskFromApi,
  taskToApi,
  deadlineFromApi,
  deadlineToApi,
  blockedTimeFromApi,
  unwrap,
  unwrapList,
} from './mappers.js';

describe('task mapper', () => {
  const row = {
    id: 't1',
    text: 'Write spec',
    date: '2026-12-09',
    slot: 32,
    duration: 4,
    done: 1,
    done_at: 123,
    priority: 'high',
    color_id: 'green',
    note: 'n',
    sort_order: 3,
    deadline_id: 'd1',
    project_id: 'p1',
    parent_task_id: null,
    created_at: 1,
    updated_at: 2,
  };

  it('maps a row to the camelCase shape with no snake_case keys left', () => {
    const task = taskFromApi(row);
    expect(task).toMatchObject({
      id: 't1',
      colorId: 'green',
      deadlineId: 'd1',
      projectId: 'p1',
      parentTaskId: null,
      done: true,
      doneAt: 123,
      sortOrder: 3,
    });
    expect(Object.keys(task).some((k) => k.includes('_'))).toBe(false);
  });

  it('fills defaults for missing values', () => {
    const task = taskFromApi({ id: 't2', text: 'x', date: '2026-12-09', done: 0 });
    expect(task).toMatchObject({
      slot: null,
      duration: 2,
      done: false,
      priority: null,
      colorId: 'white',
      note: '',
      deadlineId: null,
      team: null,
    });
  });

  it('maps changes back to snake_case and drops unknown keys', () => {
    expect(
      taskToApi({ colorId: 'brown', deadlineId: null, done: true, slot: null, team: {}, id: 'x' }),
    ).toEqual({ color_id: 'brown', deadline_id: null, done: 1, slot: null });
  });

  it('round-trips the editable fields', () => {
    const task = taskFromApi(row);
    const back = taskToApi(task);
    for (const key of ['text', 'date', 'slot', 'duration', 'priority', 'color_id', 'deadline_id']) {
      expect(back[key]).toEqual(row[key]);
    }
  });
});

describe('deadline mapper', () => {
  it('maps both ways', () => {
    const dl = deadlineFromApi({
      id: 'd1',
      title: 'Launch',
      start_date: '2026-12-01',
      due_date: '2026-12-20',
      color_idx: 2,
      project_id: null,
    });
    expect(dl).toMatchObject({ startDate: '2026-12-01', dueDate: '2026-12-20', colorIdx: 2 });
    expect(deadlineToApi({ dueDate: '2026-12-21', colorIdx: 0, nope: 1 })).toEqual({
      due_date: '2026-12-21',
      color_idx: 0,
    });
  });
});

describe('blocked time mapper', () => {
  it('parses the days list', () => {
    expect(
      blockedTimeFromApi({ id: 'b', start_slot: 48, end_slot: 52, days: '1,2,3' }),
    ).toMatchObject({ startSlot: 48, endSlot: 52, days: [1, 2, 3] });
  });
});

describe('unwrap', () => {
  it('handles wrapped and bare payloads', () => {
    expect(unwrap({ data: { a: 1 } })).toEqual({ a: 1 });
    expect(unwrap({ a: 1 })).toEqual({ a: 1 });
    expect(unwrapList({ data: [1] })).toEqual([1]);
    expect(unwrapList(null)).toEqual([]);
  });
});
