/** Small style helpers that read theme tokens, shared by the dashboard forms. */

export const sectionLabelStyle = (theme) => ({
  fontSize: 10,
  fontWeight: 500,
  color: theme.textTertiary,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
});

export const cardStyle = (theme) => ({
  background: theme.bgSecondary,
  border: `0.5px solid ${theme.border}`,
  borderRadius: theme.radius.md,
});

export const inputStyle = (theme) => ({
  width: '100%',
  padding: '8px 11px',
  borderRadius: 8,
  border: `0.5px solid ${theme.border}`,
  background: theme.bg,
  color: theme.textPrimary,
  fontSize: theme.font.body,
  fontFamily: 'inherit',
  outline: 'none',
  boxSizing: 'border-box',
});

export const selectStyle = (theme) => ({
  width: '100%',
  padding: '7px 8px',
  borderRadius: 8,
  border: `0.5px solid ${theme.border}`,
  background: theme.bg,
  color: theme.textSecondary,
  fontSize: 12,
  fontFamily: 'inherit',
});

export const fieldLabelStyle = (theme) => ({
  fontSize: 11,
  fontWeight: 500,
  color: theme.textTertiary,
  marginBottom: 4,
});

/** Duration choices in 15-minute slots. */
export const DURATION_OPTIONS = [1, 2, 3, 4, 6, 8, 12];
