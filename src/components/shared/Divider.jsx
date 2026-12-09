import { useTheme } from '../../hooks/useTheme.js';

/** Hairline rule between sections of a card. */
export default function Divider({ margin = '8px 0' }) {
  const { theme } = useTheme();
  return <div style={{ height: '0.5px', background: theme.hourRule, margin, flexShrink: 0 }} />;
}
