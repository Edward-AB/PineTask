import { useState } from 'react';
import { useTheme } from '../../hooks/useTheme.js';

/**
 * The PineTask checkbox: a rounded square (14px by default, `size` to change) with a white
 * background that fills green with a white tick and pops
 * for 200ms when ticked. It is a real button, so it works from the keyboard.
 */
export default function Checkbox({
  checked,
  onChange,
  label,
  ringColor,
  size = 14,
  className = '',
}) {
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
        width: size,
        height: size,
        padding: 0,
        border: 'none',
        background: 'none',
        borderRadius: 4,
        cursor: 'pointer',
        flexShrink: 0,
        display: 'inline-flex',
      }}
    >
      <svg
        key={checked ? 'on' : 'off'}
        width={size}
        height={size}
        viewBox="0 0 14 14"
        aria-hidden="true"
        style={{ display: 'block', animation: pop && checked ? 'checkPop 200ms ease' : 'none' }}
      >
        <rect
          x={0.75}
          y={0.75}
          width={12.5}
          height={12.5}
          rx={3.25}
          fill={checked ? theme.check : theme.checkBg}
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
