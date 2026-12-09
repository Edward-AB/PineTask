import { useEffect, useState } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import { CloseIcon } from '../icons/index.jsx';

/**
 * Toast: top-right, cream card with a hairline border and a green (success),
 * red (error) or neutral (info) accent on the left edge.
 */
export default function Toast({ message, type = 'info', onClose }) {
  const { theme } = useTheme();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 3700);
    const removeTimer = setTimeout(() => onClose?.(), 4000);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
    };
  }, [onClose]);

  const accent = { success: theme.success, error: theme.danger }[type] || theme.accentBorder;

  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className={exiting ? 'toast-exit' : 'toast-enter'}
      style={{
        position: 'fixed',
        top: 68,
        right: 20,
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 12px 10px 14px',
        borderRadius: theme.radius.sm,
        border: `0.5px solid ${theme.border}`,
        borderLeft: `3px solid ${accent}`,
        background: theme.bgSecondary,
        color: theme.textPrimary,
        fontSize: theme.font.bodySmall,
        boxShadow: theme.shadow.md,
        maxWidth: 360,
      }}
    >
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss"
        style={{ color: theme.textTertiary, cursor: 'pointer', padding: 2, display: 'flex' }}
      >
        <CloseIcon />
      </button>
    </div>
  );
}
