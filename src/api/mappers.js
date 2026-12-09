/**
 * The API speaks snake_case (the D1 column names). The frontend uses one camelCase
 * shape. Every row is mapped here on the way in and every change on the way out, so
 * components never need to know about the column names.
 */
import { DEFAULT_TASK_DURATION } from '../constants/index.js';

/** The API wraps payloads as `{ data }`. */
export const unwrap = (res) => (res && typeof res === 'object' && 'data' in res ? res.data : res);
export const unwrapList = (res) => {
  const data = unwrap(res);
  return Array.isArray(data) ? data : [];
};

/** Build a changes-object mapper from a { camelKey: 'snake_key' } table. Unknown keys are dropped. */
function toApi(fields, encoders = {}) {
  return (changes) => {
    const out = {};
    for (const [key, value] of Object.entries(changes)) {
      if (!(key in fields) || value === undefined) continue;
      out[fields[key]] = encoders[key] ? encoders[key](value) : value;
    }
    return out;
  };
}

// ── Tasks ────────────────────────────────────────────────────────────────────

const TASK_FIELDS = {
  text: 'text',
  date: 'date',
  slot: 'slot',
  duration: 'duration',
  done: 'done',
  priority: 'priority',
  colorId: 'color_id',
  note: 'note',
  sortOrder: 'sort_order',
  deadlineId: 'deadline_id',
  projectId: 'project_id',
  parentTaskId: 'parent_task_id',
};

export function taskFromApi(row) {
  return {
    id: row.id,
    text: row.text ?? '',
    date: row.date,
    slot: row.slot ?? null,
    duration: row.duration || DEFAULT_TASK_DURATION,
    done: !!row.done,
    doneAt: row.done_at ?? null,
    priority: row.priority || null,
    colorId: row.color_id || 'white',
    note: row.note ?? '',
    sortOrder: row.sort_order ?? 0,
    deadlineId: row.deadline_id ?? null,
    projectId: row.project_id ?? null,
    parentTaskId: row.parent_task_id ?? null,
    team: row.team ?? null,
    createdAt: row.created_at ?? null,
    updatedAt: row.updated_at ?? null,
  };
}

export const taskToApi = toApi(TASK_FIELDS, { done: (v) => (v ? 1 : 0) });

// ── Deadlines ────────────────────────────────────────────────────────────────

const DEADLINE_FIELDS = {
  title: 'title',
  description: 'description',
  startDate: 'start_date',
  dueDate: 'due_date',
  colorIdx: 'color_idx',
  projectId: 'project_id',
  archived: 'archived',
};

export function deadlineFromApi(row) {
  return {
    id: row.id,
    title: row.title ?? '',
    description: row.description ?? '',
    startDate: row.start_date ?? null,
    dueDate: row.due_date ?? null,
    colorIdx: row.color_idx ?? 0,
    projectId: row.project_id ?? null,
    archived: !!row.archived,
    createdAt: row.created_at ?? null,
    updatedAt: row.updated_at ?? null,
  };
}

export const deadlineToApi = toApi(DEADLINE_FIELDS, { archived: (v) => (v ? 1 : 0) });

// ── Blocked times ────────────────────────────────────────────────────────────

export function blockedTimeFromApi(row) {
  return {
    id: row.id,
    label: row.label ?? 'Blocked',
    startSlot: row.start_slot,
    endSlot: row.end_slot,
    /** Weekdays the block applies to, as JS `Date#getDay()` numbers (0 = Sunday). */
    days: String(row.days ?? '0,1,2,3,4,5,6')
      .split(',')
      .map(Number)
      .filter((n) => Number.isInteger(n)),
    color: row.color ?? null,
  };
}
