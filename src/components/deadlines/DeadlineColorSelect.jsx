import { useTheme } from '../../hooks/useTheme.js';
import { ChevronDownIcon } from '../icons/index.jsx';

const NAMES = ['Amber', 'Rose', 'Teal', 'Coral', 'Stone', 'Sage'];

/** Deadline colour dropdown, tinted with the chosen colour (as in v1). */
export default function DeadlineColorSelect({ value, onChange }) {
  const { theme } = useTheme();
  const c = theme.deadline[value] || theme.deadline[0];
  return (
    <div style={{ position: 'relative' }}>
      <select
        aria-label="Deadline colour"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          width: '100%',
          fontSize: 12,
          borderRadius: 7,
          border: `1.5px solid ${c.border}`,
          padding: '5px 8px',
          background: c.bg,
          color: c.text,
          cursor: 'pointer',
          outline: 'none',
          appearance: 'none',
        }}
      >
        {theme.deadline.map((_, i) => (
          <option key={i} value={i}>
            {NAMES[i]}
          </option>
        ))}
      </select>
      <div
        style={{
          position: 'absolute',
          right: 8,
          top: '50%',
          transform: 'translateY(-50%)',
          pointerEvents: 'none',
          color: c.text,
        }}
      >
        <ChevronDownIcon size={10} />
      </div>
    </div>
  );
}
