import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import Card from '../shared/Card.jsx';
import { ChevronDownIcon, NoteIcon } from '../icons/index.jsx';

const AUTOSAVE_DELAY = 800;

/**
 * Collapsible free-text note for the selected day. Typing autosaves after a short
 * pause (one request, not one per keystroke) and again when the box loses focus.
 */
export default function DayNoteCard({ note, onSave }) {
  const { theme } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const [value, setValue] = useState(note);
  const dirty = useRef(false);
  const timer = useRef(null);
  const latest = useRef({ value, onSave });
  latest.current = { value, onSave };

  // Follow the saved note (it loads after the card) unless the user is mid-edit.
  useEffect(() => {
    if (!dirty.current) setValue(note);
  }, [note]);

  const flush = () => {
    clearTimeout(timer.current);
    if (!dirty.current) return;
    dirty.current = false;
    latest.current.onSave(latest.current.value);
  };

  // Save anything still pending when the card goes away (day change, navigation).
  useEffect(() => flush, []);

  const handleChange = (e) => {
    setValue(e.target.value);
    dirty.current = true;
    clearTimeout(timer.current);
    timer.current = setTimeout(flush, AUTOSAVE_DELAY);
  };

  return (
    <Card padding="12px 14px">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          width: '100%',
          textAlign: 'left',
        }}
      >
        <span
          style={{
            fontSize: theme.font.bodySmall,
            fontWeight: 600,
            color: theme.textSecondary,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            minWidth: 0,
          }}
        >
          <NoteIcon />
          Day note
          {value && !expanded && (
            <span
              style={{
                fontWeight: 400,
                color: theme.textTertiary,
                marginLeft: 4,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              - {value.slice(0, 40)}
              {value.length > 40 ? '...' : ''}
            </span>
          )}
        </span>
        <span
          style={{
            display: 'flex',
            color: theme.textTertiary,
            transition: 'transform 150ms ease',
            transform: expanded ? 'rotate(180deg)' : 'none',
          }}
        >
          <ChevronDownIcon />
        </span>
      </button>
      {expanded && (
        <textarea
          value={value}
          onChange={handleChange}
          onBlur={flush}
          placeholder="Write a note for today..."
          aria-label="Day note"
          style={{
            width: '100%',
            marginTop: 10,
            padding: '10px 12px',
            fontSize: theme.font.body,
            fontFamily: 'inherit',
            color: theme.textPrimary,
            background: theme.bgTertiary,
            border: `1px solid ${theme.border}`,
            borderRadius: theme.radius.md,
            outline: 'none',
            resize: 'vertical',
            minHeight: 72,
            boxSizing: 'border-box',
          }}
        />
      )}
    </Card>
  );
}
