import { useRef, useState } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import { DEFAULT_TASK_DURATION, PRIORITY_ORDER } from '../../constants/index.js';
import Card from '../shared/Card.jsx';
import SectionLabel from '../shared/SectionLabel.jsx';
import TaskColorSwatches from '../shared/TaskColorSwatches.jsx';
import {
  DURATION_OPTIONS,
  fieldLabelStyle,
  inputStyle,
  selectStyle,
} from '../shared/formStyles.js';

const capitalise = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * The ADD TASK card.
 *
 * After adding, the "what" fields (name, colour, priority, team) reset. Duration,
 * deadline and project stay selected so several tasks can be added to the same
 * deadline in a row; a short hint under the selects says so.
 */
export default function AddTaskForm({ onAdd, deadlines, projects, teams, inputRef: externalRef }) {
  const { theme } = useTheme();
  const [text, setText] = useState('');
  const [priority, setPriority] = useState(null);
  const [colorId, setColorId] = useState('white');
  const [duration, setDuration] = useState(DEFAULT_TASK_DURATION);
  const [deadlineId, setDeadlineId] = useState('');
  const [projectId, setProjectId] = useState('');
  const [teamId, setTeamId] = useState('');
  const internalRef = useRef(null);
  const inputRef = externalRef || internalRef;

  // A deadline deleted elsewhere must not stay selected.
  const activeDeadlineId = deadlines.some((d) => d.id === deadlineId) ? deadlineId : '';
  const activeProjectId = projects.some((p) => p.id === projectId) ? projectId : '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(
      {
        text: text.trim(),
        priority,
        colorId,
        duration,
        deadlineId: activeDeadlineId || null,
        projectId: activeProjectId || null,
      },
      { teamId: teamId || null },
    );
    setText('');
    setPriority(null);
    setColorId('white');
    setTeamId('');
    inputRef.current?.focus();
  };

  const select = selectStyle(theme);
  const stickySelect = { ...select, borderColor: theme.accentBorder, color: theme.textPrimary };
  const fieldLabel = fieldLabelStyle(theme);
  const sticky = [activeDeadlineId && 'deadline', activeProjectId && 'project'].filter(Boolean);

  return (
    <Card padding="16px 18px">
      <SectionLabel>Add task</SectionLabel>
      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          aria-label="Task name"
          style={{ ...inputStyle(theme), marginBottom: 10 }}
        />

        <div
          style={{ marginBottom: 10 }}
          title={activeDeadlineId ? 'The deadline sets the colour' : undefined}
        >
          <TaskColorSwatches value={colorId} onChange={setColorId} dimmed={!!activeDeadlineId} />
        </div>

        <div style={{ display: 'flex', gap: 5, marginBottom: 10 }}>
          {PRIORITY_ORDER.map((key) => {
            const active = priority === key;
            const pc = theme.priority[key];
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setPriority(active ? null : key)}
                style={{
                  flex: 1,
                  padding: '6px 0',
                  borderRadius: 20,
                  fontSize: 12,
                  fontWeight: 500,
                  background: active ? pc.bg : 'transparent',
                  color: active ? pc.text : theme.textSecondary,
                  border: `1px solid ${active ? pc.border : theme.border}`,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 5,
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: active ? pc.dot : theme.textTertiary,
                  }}
                />
                {capitalise(key)}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: sticky.length ? 4 : 10 }}>
          <label style={{ flex: 1, minWidth: 0 }}>
            <div style={fieldLabel}>Duration</div>
            <select
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              style={select}
            >
              {DURATION_OPTIONS.map((d) => (
                <option key={d} value={d}>
                  {d * 15} min
                </option>
              ))}
            </select>
          </label>

          <label style={{ flex: 1, minWidth: 0 }}>
            <div style={fieldLabel}>Deadline</div>
            <select
              value={activeDeadlineId}
              onChange={(e) => setDeadlineId(e.target.value)}
              style={activeDeadlineId ? stickySelect : select}
            >
              <option value="">None</option>
              {deadlines.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.title}
                </option>
              ))}
            </select>
          </label>

          {projects.length > 0 && (
            <label style={{ flex: 1, minWidth: 0 }}>
              <div style={fieldLabel}>Project</div>
              <select
                value={activeProjectId}
                onChange={(e) => setProjectId(e.target.value)}
                style={activeProjectId ? stickySelect : select}
              >
                <option value="">None</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        {sticky.length > 0 && (
          <div style={{ fontSize: 10, color: theme.textTertiary, marginBottom: 10 }}>
            The {sticky.join(' and ')} {sticky.length > 1 ? 'stay' : 'stays'} selected for your next
            task.
          </div>
        )}

        {teams.length > 0 && (
          <label style={{ display: 'block', marginBottom: 10 }}>
            <div style={fieldLabel}>Assign to team</div>
            <select value={teamId} onChange={(e) => setTeamId(e.target.value)} style={select}>
              <option value="">None (personal task)</option>
              {teams.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
        )}

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '8px 0',
            borderRadius: 8,
            background: theme.accentBtn,
            color: theme.accentBtnText,
            fontWeight: 500,
            fontSize: 13,
            border: 'none',
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          Add task
        </button>
      </form>
    </Card>
  );
}
