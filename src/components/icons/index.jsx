/**
 * PineTask icons: 1px stroke, rounded caps, drawn in the current text colour.
 * Add new icons here rather than using emoji or text glyphs.
 */
function Icon({ size = 12, children, strokeWidth = 1, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
      {...rest}
    >
      {children}
    </svg>
  );
}

/** Return a scheduled task to the unscheduled list. */
export const UnscheduleIcon = (props) => (
  <Icon {...props}>
    <path d="M4.5 3 2 5.5 4.5 8" />
    <path d="M2 5.5h5.5a2.5 2.5 0 0 1 0 5H6" />
  </Icon>
);

/** Move to the next day. */
export const ArrowRightIcon = (props) => (
  <Icon {...props}>
    <path d="M2 6h8" />
    <path d="M7 3l3 3-3 3" />
  </Icon>
);

export const CloseIcon = (props) => (
  <Icon {...props}>
    <path d="M3 3l6 6M9 3l-6 6" />
  </Icon>
);

export const PlusIcon = (props) => (
  <Icon {...props}>
    <path d="M6 2.5v7M2.5 6h7" />
  </Icon>
);

export const MinusIcon = (props) => (
  <Icon {...props}>
    <path d="M2.5 6h7" />
  </Icon>
);

export const ChevronDownIcon = (props) => (
  <Icon {...props}>
    <path d="M3 4.5 6 7.5l3-3" />
  </Icon>
);

export const ChevronUpIcon = (props) => (
  <Icon {...props}>
    <path d="M3 7.5 6 4.5l3 3" />
  </Icon>
);

export const ChevronLeftIcon = (props) => (
  <Icon {...props}>
    <path d="M7.5 3 4.5 6l3 3" />
  </Icon>
);

export const ChevronRightIcon = (props) => (
  <Icon {...props}>
    <path d="M4.5 3l3 3-3 3" />
  </Icon>
);

/** The v1 notepad. `filled` tints the page when the task has a note. */
export function NoteIcon({ filled = false, size = 12 }) {
  return (
    <Icon size={size}>
      <rect
        x={1}
        y={1}
        width={10}
        height={10}
        rx={1.5}
        strokeWidth={1.2}
        fill={filled ? 'currentColor' : 'none'}
        fillOpacity={filled ? 0.18 : 0}
      />
      <path d="M3 4h6M3 6.5h6M3 9h4" />
    </Icon>
  );
}
