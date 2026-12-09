import { useState } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import { PRIORITY_ORDER } from '../../constants/index.js';
import TaskColorSwatches from '../shared/TaskColorSwatches.jsx';
import { DURATION_OPTIONS } from '../shared/formStyles.js';

/**
 * Inline editor for every editable field of a task. `onSave` receives only the
 * fields that changed.
 */
export default function TaskEditor({ task, deadlines, projects, onSave, onCancel }) {
  const { theme } = useTheme();
  const [draft, setDraft] = useState({
    text: task.text,
    priority: task.priority,
    colorId: task.colorId,
    duration: task.duration,
    deadlineId: task.deadlineId,
    projectId: task.projectId,
  });
  const set = (changes) => setDraft((d) => ({ ...d, ...changes }));

  const save = () => {
    const next = { ...draft, text: draft.text.trim() || task.text };
    const changes = {};
    for (const key of Object.keys(next)) {
      if (next[key] !== task[key]) changes[key] = next[key];
    }
    onSave(changes);
  };

  const P = theme.priority;
  const durations = DURATION_OPTIONS.includes(draft.duration)
    ? DURATION_OPTIONS
    : [...DURATION_OPTIONS, draft.duration].sort((a, b) => a - b);

  const select = {
    flex: 1,
    minWidth: 0,
    fontSize: 11,
    padding: '3px 4px',
    borderRadius: 6,
    border: `0.5px solid ${theme.border}`,
    background: theme.bg,
    color: theme.textSecondary,
    fontFamily: 'inherit',
  };
  const button = { flex: 1, fontSize: 11, padding: '3px 0', borderRadius: 6, cursor: 'pointer' };

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === 'Escape') onCancel();
      }}
    >
      <input
        value={draft.text}
        onChange={(e) => set({ text: e.target.value })}
        onKeyDown={(e) => e.key === 'Enter' && save()}
        aria-label="Task name"
        autoFocus
        style={{
          width: '100%',
          fontSize: 12,
          borderRadius: 6,
          border: `0.5px solid ${theme.border}`,
          padding: '3px 7px',
          marginBottom: 5,
          boxSizing: 'border-box',
          background: theme.bg,
          color: theme.textPrimary,
        }}
      />

      <div
        style={{ marginBottom: 5 }}
        title={draft.deadlineId ? 'The deadline sets the colour' : ''}
      >
        <TaskColorSwatches
          value={draft.colorId}
          onChange={(colorId) => set({ colorId })}
          dimmed={!!draft.deadlineId}
          compact
        />
      </div>

      <div style={{ display: 'flex', gap: 3, marginBottom: 5 }}>
        {PRIORITY_ORDER.map((p) => {
          const active = draft.priority === p;
          return (
            <button
              key={p}
              type="button"
              aria-pressed={active}
              onClick={() => set({ priority: active ? null : p })}
              style={{
                ...button,
                padding: '2px 0',
                fontSize: 10,
                borderRadius: 20,
                border: `1px solid ${active ? P[p].border : theme.border}`,
                background: active ? P[p].bg : 'transparent',
                color: active ? P[p].text : theme.textSecondary,
              }}
            >
              {p}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: 4, marginBottom: 5 }}>
        <select
          aria-label="Duration"
          value={draft.duration}
          onChange={(e) => set({ duration: Number(e.target.value) })}
          style={select}
        >
          {durations.map((d) => (
            <option key={d} value={d}>
              {d * 15} min
            </option>
          ))}
        </select>
        <select
          aria-label="Deadline"
          value={draft.deadlineId || ''}
          onChange={(e) => set({ deadlineId: e.target.value || null })}
          style={select}
        >
          <option value="">No deadline</option>
          {deadlines.map((d) => (
            <option key={d.id} value={d.id}>
              {d.title}
            </option>
          ))}
        </select>
        {projects.length > 0 && (
          <select
            aria-label="Project"
            value={draft.projectId || ''}
            onChange={(e) => set({ projectId: e.target.value || null })}
            style={select}
          >
            <option value="">No project</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        )}
      </div>

      <div style={{ display: 'flex', gap: 4 }}>
        <button
          type="button"
          onClick={save}
          style={{
            ...button,
            border: 'none',
            background: theme.accentBtn,
            color: theme.accentBtnText,
          }}
        >
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          style={{
            ...button,
            border: `0.5px solid ${theme.border}`,
            background: 'transparent',
            color: theme.textSecondary,
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
