import { useState } from 'react';
import { useTheme } from '../../hooks/useTheme.js';

/**
 * The PineTask checkbox: a 14px circle that fills green with a white tick and pops
 * for 200ms when ticked. It is a real button, so it works from the keyboard.
 */
export default function Checkbox({ checked, onChange, label, ringColor, className = '' }) {
  const { theme } = useTheme();
  // Only pop in response to a click, not when an already-ticked task first renders.
  const [pop, setPop] = useState(false);

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      className={`pt-check ${className}`}
      onClick={(e) => {
        e.stopPropagation();
        setPop(true);
        onChange(!checked);
      }}
      style={{
        width: 14,
        height: 14,
        padding: 0,
        border: 'none',
        background: 'none',
        borderRadius: '50%',
        cursor: 'pointer',
        flexShrink: 0,
        display: 'inline-flex',
      }}
    >
      <svg
        key={checked ? 'on' : 'off'}
        width={14}
        height={14}
        viewBox="0 0 14 14"
        aria-hidden="true"
        style={{ display: 'block', animation: pop && checked ? 'checkPop 200ms ease' : 'none' }}
      >
        <circle
          cx={7}
          cy={7}
          r={6.25}
          fill={checked ? theme.check : 'transparent'}
          stroke={checked ? theme.check : ringColor || theme.textTertiary}
          strokeWidth={1}
        />
        {checked && (
          <path
            d="M4.2 7.2l2 2 3.6-4"
            fill="none"
            stroke={theme.onAccent}
            strokeWidth={1.4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </button>
  );
}
