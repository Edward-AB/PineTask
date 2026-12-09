import { useState } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import { todayKey } from '../../utils/dates.js';
import { validateDeadlineDates } from '../../utils/deadlines.js';
import DeadlineColorSelect from './DeadlineColorSelect.jsx';

/** The always-visible "add deadline" form under the deadline list. */
export default function DeadlineForm({ onAdd }) {
  const { theme } = useTheme();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState(todayKey);
  const [dueDate, setDueDate] = useState('');
  const [colorIdx, setColorIdx] = useState(0);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const problem = !title.trim()
      ? 'Give the deadline a title.'
      : validateDeadlineDates(startDate, dueDate);
    setError(problem);
    if (problem) return;

    setSaving(true);
    const saved = await onAdd({
      title: title.trim(),
      description,
      startDate,
      dueDate,
      colorIdx,
      projectId: null,
    });
    setSaving(false);
    if (!saved) return; // the hook has shown a toast; keep what was typed
    setTitle('');
    setDescription('');
    setStartDate(todayKey());
    setDueDate('');
    setColorIdx(0);
  };

  const input = {
    width: '100%',
    fontSize: 12,
    borderRadius: 7,
    border: `0.5px solid ${theme.border}`,
    padding: '6px 9px',
    background: theme.surface,
    color: theme.textPrimary,
    boxSizing: 'border-box',
    outline: 'none',
  };
  const label = { fontSize: 10, color: theme.textTertiary, marginBottom: 4, display: 'block' };

  return (
    <form
      onSubmit={submit}
      noValidate
      style={{ borderTop: `0.5px solid ${theme.borderLight}`, paddingTop: 12, marginTop: 4 }}
    >
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Deadline title"
        aria-label="Deadline title"
        style={{ ...input, marginBottom: 6 }}
      />
      <input
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description (optional)"
        aria-label="Description"
        style={{ ...input, marginBottom: 6 }}
      />
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <label style={{ flex: 1, minWidth: 0 }}>
          <span style={label}>Start</span>
          <input
            type="date"
            value={startDate}
            max={dueDate || undefined}
            onChange={(e) => setStartDate(e.target.value)}
            style={input}
          />
        </label>
        <label style={{ flex: 1, minWidth: 0 }}>
          <span style={label}>Due date</span>
          <input
            type="date"
            value={dueDate}
            min={startDate || undefined}
            onChange={(e) => setDueDate(e.target.value)}
            style={input}
          />
        </label>
      </div>
      <div style={{ marginBottom: 8 }}>
        <DeadlineColorSelect value={colorIdx} onChange={setColorIdx} />
      </div>
      {error && (
        <div role="alert" style={{ fontSize: 11, color: theme.danger, marginBottom: 6 }}>
          {error}
        </div>
      )}
      <button
        type="submit"
        disabled={saving}
        style={{
          width: '100%',
          background: theme.accentBtn,
          border: 'none',
          borderRadius: 8,
          padding: '7px 0',
          cursor: 'pointer',
          color: theme.accentBtnText,
          fontSize: 12,
          fontWeight: 500,
          opacity: saving ? 0.7 : 1,
        }}
      >
        Add deadline
      </button>
    </form>
  );
}
