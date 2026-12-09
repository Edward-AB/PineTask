import { useTheme } from '../../hooks/useTheme.js';

/** Lowercase priority pill with a dot, e.g. "● high". No priority reads "none".
 * `compact` trims it to 12px tall so it fits inside a 15-minute schedule pill. */
export default function PriorityTag({ priority, compact = false }) {
  const { theme } = useTheme();
  const key = priority || 'none';
  const c = theme.priority[key] || theme.priority.none;
  return (
    <span
      style={{
        fontSize: 9,
        lineHeight: compact ? '11px' : undefined,
        padding: compact ? '0 5px 0 4px' : '1px 5px 1px 4px',
        borderRadius: 20,
        background: c.bg,
        color: c.text,
        border: `0.5px solid ${c.border}`,
        flexShrink: 0,
        whiteSpace: 'nowrap',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 3,
      }}
    >
      <span
        style={{
          width: 5,
          height: 5,
          borderRadius: '50%',
          background: c.dot,
          flexShrink: 0,
          display: 'inline-block',
        }}
      />
      {key}
    </span>
  );
}
