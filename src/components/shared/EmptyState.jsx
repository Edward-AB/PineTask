import { useTheme } from '../../hooks/useTheme.js';

/** Empty state: the PineTask tree with a warm line of text. `compact` fits inside a card. */
export default function EmptyState({ title, description, compact = false }) {
  const { theme } = useTheme();
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: compact ? '14px 12px' : '48px 24px',
        textAlign: 'center',
      }}
    >
      <div
        style={{ fontSize: compact ? 20 : 36, marginBottom: compact ? 4 : 12 }}
        aria-hidden="true"
      >
        🌲
      </div>
      {title && (
        <div
          style={{
            fontSize: compact ? theme.font.bodySmall : theme.font.heading,
            fontWeight: 500,
            color: theme.textSecondary,
            marginBottom: description ? 4 : 0,
          }}
        >
          {title}
        </div>
      )}
      {description && (
        <div
          style={{
            fontSize: compact ? 11 : theme.font.body,
            color: theme.textTertiary,
            maxWidth: 320,
            lineHeight: 1.5,
          }}
        >
          {description}
        </div>
      )}
    </div>
  );
}
