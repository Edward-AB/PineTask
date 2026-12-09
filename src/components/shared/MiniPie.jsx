import { useTheme } from '../../hooks/useTheme.js';

/** Tiny progress pie for deadline cards. Shows a tick when complete. */
export default function MiniPie({ pct, color, size = 26 }) {
  const { theme } = useTheme();
  const r = 11;
  const cx = 14;
  const cy = 14;
  const base = <circle cx={cx} cy={cy} r={r} fill={color} opacity={0.2} />;
  let content = null;

  if (pct >= 100) {
    content = (
      <>
        <circle cx={cx} cy={cy} r={r} fill={color} />
        <path
          d="M9 14l3 3 7-7"
          stroke={theme.onAccent}
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </>
    );
  } else if (pct > 0) {
    const sweep = (pct / 100) * 2 * Math.PI;
    const start = -Math.PI / 2;
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(start + sweep);
    const y2 = cy + r * Math.sin(start + sweep);
    content = (
      <path
        d={`M${cx},${cy} L${x1},${y1} A${r},${r},0,${sweep > Math.PI ? 1 : 0},1,${x2},${y2} Z`}
        fill={color}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      {base}
      {content}
    </svg>
  );
}
