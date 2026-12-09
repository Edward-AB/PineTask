import { useState } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import Modal from '../shared/Modal.jsx';

/** The task notes popup. */
export default function NoteModal({ task, onSave, onClose }) {
  const { theme } = useTheme();
  const [text, setText] = useState(task.note || '');

  return (
    <Modal open onClose={onClose} title={task.text} width={620}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add notes…"
        aria-label="Task notes"
        autoFocus
        style={{
          width: '100%',
          minHeight: 280,
          fontSize: 13,
          borderRadius: 10,
          border: `0.5px solid ${theme.border}`,
          padding: '11px 13px',
          background: theme.bg,
          color: theme.textPrimary,
          resize: 'none',
          outline: 'none',
          fontFamily: 'inherit',
          lineHeight: 1.7,
          display: 'block',
        }}
      />
      <div style={{ display: 'flex', gap: 10, marginTop: 14, justifyContent: 'flex-end' }}>
        <button
          type="button"
          onClick={onClose}
          style={{
            fontSize: 13,
            padding: '8px 20px',
            borderRadius: 8,
            border: `0.5px solid ${theme.border}`,
            background: 'transparent',
            color: theme.textSecondary,
            cursor: 'pointer',
          }}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => onSave(text)}
          style={{
            fontSize: 13,
            padding: '8px 20px',
            borderRadius: 8,
            border: 'none',
            background: theme.accentBtn,
            color: theme.accentBtnText,
            cursor: 'pointer',
            fontWeight: 500,
          }}
        >
          Save note
        </button>
      </div>
    </Modal>
  );
}
