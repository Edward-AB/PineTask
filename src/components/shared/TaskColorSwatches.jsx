import { useTheme } from '../../hooks/useTheme.js';

/**
 * Task colour picker: pill-shaped swatches that share the full width of their column.
 * The selection ring is an outline, so choosing a colour never moves the swatches.
 */
export default function TaskColorSwatches({ value, onChange, compact = false, dimmed = false }) {
  const { theme } = useTheme();

  return (
    <div
      role="radiogroup"
      aria-label="Task colour"
      style={{ display: 'flex', gap: 6, opacity: dimmed ? 0.45 : 1 }}
    >
      {theme.taskColor.map((c) => {
        const selected = value === c.id;
        return (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={c.id}
            title={c.id}
            className="swatch"
            onClick={() => onChange(c.id)}
            style={{
              flex: '1 1 0',
              minWidth: 0,
              height: compact ? 20 : 28,
              borderRadius: 20,
              background: c.bg,
              border: `1px solid ${c.border}`,
              outline: selected ? `2px solid ${c.border}` : '2px solid transparent',
              outlineOffset: 1,
              cursor: 'pointer',
              padding: 0,
            }}
          />
        );
      })}
    </div>
  );
}
