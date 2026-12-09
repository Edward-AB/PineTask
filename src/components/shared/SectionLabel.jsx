import { useTheme } from '../../hooks/useTheme.js';
import { sectionLabelStyle } from './formStyles.js';

/** Small uppercase heading used at the top of cards and list sections. */
export default function SectionLabel({ children, color, dot, marginBottom = 10, style }) {
  const { theme } = useTheme();
  return (
    <div
      style={{
        ...sectionLabelStyle(theme),
        ...(color ? { color } : null),
        marginBottom,
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        ...style,
      }}
    >
      {dot && (
        <span
          style={{ width: 6, height: 6, borderRadius: '50%', background: dot, flexShrink: 0 }}
        />
      )}
      {children}
    </div>
  );
}
