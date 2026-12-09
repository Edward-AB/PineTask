import { useState } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import { daysUntil, formatShortDate } from '../../utils/dates.js';
import { validateDeadlineDates } from '../../utils/deadlines.js';
import MiniPie from '../shared/MiniPie.jsx';
import { ChevronDownIcon, ChevronUpIcon } from '../icons/index.jsx';
import DeadlineColorSelect from './DeadlineColorSelect.jsx';

function dueLabel(days) {
  if (days < 0) return `${Math.abs(days)}d overdue`;
  if (days === 0) return 'Due today';
  if (days === 1) return 'Due tomorrow';
  return `${days}d left`;
}

/**
 * A collapsed deadline card (name + days left) that expands to show progress and its
 * tasks. `tasks` are the tasks to list; `onRemove` is optional.
 */
export default function DeadlineItem({
  deadline,
  color,
  tasks,
  expanded,
  onToggle,
  onSave,
  onRemove,
}) {
  const { theme } = useTheme();
  const c = color;
  const doneCount = tasks.filter((t) => t.done).length;
  const pct = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;
  const days = daysUntil(deadline.dueDate);
  const overdue = days !== null && days < 0;
  const urgent = days !== null && days >= 0 && days <= 3;

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState(null);

  const startEdit = () => {
    setDraft({
      title: deadline.title,
      startDate: deadline.startDate || deadline.dueDate,
      dueDate: deadline.dueDate,
      colorIdx: deadline.colorIdx,
    });
    setError(null);
    setEditing(true);
  };

  const saveEdit = () => {
    const problem = !draft.title.trim()
      ? 'Give the deadline a title.'
      : validateDeadlineDates(draft.startDate, draft.dueDate);
    setError(problem);
    if (problem) return;
    onSave(deadline.id, { ...draft, title: draft.title.trim() });
    setEditing(false);
  };

  const field = {
    width: '100%',
    fontSize: 11,
    borderRadius: 7,
    border: `0.5px solid ${c.border}`,
    padding: '5px 6px',
    background: 'transparent',
    color: c.text,
    boxSizing: 'border-box',
    outline: 'none',
    marginBottom: 5,
  };
  const smallButton = {
    fontSize: 10,
    background: 'none',
    borderRadius: 5,
    padding: '2px 8px',
    cursor: 'pointer',
  };

  return (
    <div
      style={{
        borderRadius: 10,
        border: `0.5px solid ${c.border}`,
        background: c.bg + '99',
        marginBottom: 8,
        overflow: 'hidden',
      }}
    >
      <button
        type="button"
        aria-expanded={expanded}
        onClick={onToggle}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '9px 10px',
          cursor: 'pointer',
          width: '100%',
          textAlign: 'left',
        }}
      >
        <MiniPie pct={pct} color={c.dot} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: c.text,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {deadline.title}
          </div>
          {days !== null && (
            <div
              style={{
                fontSize: 10,
                color: overdue ? theme.danger : urgent ? theme.urgent : c.dot,
                marginTop: 1,
              }}
            >
              {dueLabel(days)}
            </div>
          )}
        </div>
        <span style={{ color: c.dot, flexShrink: 0 }}>
          {expanded ? <ChevronUpIcon size={11} /> : <ChevronDownIcon size={11} />}
        </span>
      </button>

      {expanded && (
        <div style={{ borderTop: `0.5px solid ${c.border}`, padding: 10 }}>
          {editing ? (
            <div>
              <input
                aria-label="Deadline title"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                style={{ ...field, fontSize: 12, padding: '5px 8px' }}
              />
              <div style={{ display: 'flex', gap: 6 }}>
                <input
                  type="date"
                  aria-label="Start date"
                  title="Start date"
                  value={draft.startDate || ''}
                  max={draft.dueDate || undefined}
                  onChange={(e) => setDraft({ ...draft, startDate: e.target.value })}
                  style={field}
                />
                <input
                  type="date"
                  aria-label="Due date"
                  title="Due date"
                  value={draft.dueDate || ''}
                  min={draft.startDate || undefined}
                  onChange={(e) => setDraft({ ...draft, dueDate: e.target.value })}
                  style={field}
                />
              </div>
              <DeadlineColorSelect
                value={draft.colorIdx}
                onChange={(colorIdx) => setDraft({ ...draft, colorIdx })}
              />
              {error && (
                <div role="alert" style={{ fontSize: 10, color: theme.danger, marginTop: 6 }}>
                  {error}
                </div>
              )}
              <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                <button
                  type="button"
                  onClick={saveEdit}
                  style={{
                    flex: 1,
                    fontSize: 11,
                    padding: '5px 0',
                    borderRadius: 7,
                    border: 'none',
                    background: c.dot,
                    color: theme.onAccent,
                    cursor: 'pointer',
                  }}
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  style={{
                    flex: 1,
                    fontSize: 11,
                    padding: '5px 0',
                    borderRadius: 7,
                    border: `0.5px solid ${c.border}`,
                    background: 'transparent',
                    color: c.text,
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <div style={{ fontSize: 11, color: c.text, marginBottom: 6 }}>
                Due: {formatShortDate(deadline.dueDate)}
              </div>
              <div style={{ fontSize: 11, color: c.text, marginBottom: 6 }}>
                {doneCount}/{tasks.length} tasks complete
              </div>
              <div
                style={{
                  height: 5,
                  borderRadius: 4,
                  background: c.border + '44',
                  overflow: 'hidden',
                  marginBottom: 8,
                }}
              >
                <div
                  style={{ height: '100%', width: `${pct}%`, background: c.dot, borderRadius: 4 }}
                />
              </div>
              {tasks.map((t) => (
                <div
                  key={t.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 11,
                    padding: '3px 0',
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: theme.priority[t.priority || 'none'].dot,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      flex: 1,
                      color: t.done ? theme.textTertiary : c.text,
                      textDecoration: t.done ? 'line-through' : 'none',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {t.text}
                  </span>
                </div>
              ))}
              <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                <button
                  type="button"
                  onClick={startEdit}
                  style={{ ...smallButton, color: c.text, border: `0.5px solid ${c.border}` }}
                >
                  Edit
                </button>
                {onRemove && (
                  <button
                    type="button"
                    onClick={onRemove}
                    style={{
                      ...smallButton,
                      color: theme.danger,
                      border: `0.5px solid ${theme.danger}`,
                    }}
                  >
                    Remove
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
