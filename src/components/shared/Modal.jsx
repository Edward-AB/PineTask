import { useEffect } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import { CloseIcon } from '../icons/index.jsx';

/**
 * Centred dialog. The backdrop fades in and the panel fades and scales in over
 * 200ms (`.modal-*` classes in animations.css). Escape or a backdrop click closes it.
 */
export default function Modal({ open, onClose, title, children, width = 520 }) {
  const { theme } = useTheme();

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop-enter"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.38)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="modal-content-enter"
        style={{
          background: theme.bgSecondary,
          border: `0.5px solid ${theme.border}`,
          borderRadius: 16,
          padding: 28,
          width,
          maxWidth: '90vw',
          maxHeight: '80vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: 14,
          }}
        >
          <div style={{ fontWeight: 500, fontSize: 14, color: theme.textPrimary, flex: 1 }}>
            {title}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            style={{ color: theme.textTertiary, cursor: 'pointer', padding: 4, display: 'flex' }}
          >
            <CloseIcon size={14} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
