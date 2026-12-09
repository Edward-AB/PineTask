import { Link } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme.js';

export default function ResetConfirmPage() {
  const { theme } = useTheme();
  return (
    <div style={{ maxWidth: 400, margin: '80px auto', padding: '0 24px', textAlign: 'center' }}>
      <div
        style={{
          padding: 32,
          borderRadius: theme.radius.xl,
          border: `0.5px solid ${theme.border}`,
          background: theme.bgSecondary,
        }}
      >
        <h1
          style={{
            fontSize: theme.font.headingLg,
            fontWeight: 600,
            color: theme.textPrimary,
            marginBottom: 12,
          }}
        >
          Password Reset
        </h1>
        <p style={{ color: theme.textSecondary, marginBottom: 20 }}>
          Password reset confirmation is not yet available. Please contact support.
        </p>
        <Link to="/login" style={{ color: theme.accent }}>
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
