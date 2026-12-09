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
      style={{ flexShrink: 0, display: 'inline-block', verticalAlign: '-1px' }}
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

// ── Navigation (14px, used by the header pills and the sidebar) ──────────────

function NavIcon({ children }) {
  return (
    <svg
      width={14}
      height={14}
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'inline-block', verticalAlign: '-1px' }}
    >
      {children}
    </svg>
  );
}

export const DashboardIcon = () => (
  <NavIcon>
    <rect x="1" y="1" width="5" height="5" rx="1" />
    <rect x="8" y="1" width="5" height="5" rx="1" />
    <rect x="1" y="8" width="5" height="5" rx="1" />
    <rect x="8" y="8" width="5" height="5" rx="1" />
  </NavIcon>
);

export const ProjectsIcon = () => (
  <NavIcon>
    <rect x="1" y="2" width="12" height="10" rx="1.5" />
    <path d="M1 5h12" strokeLinecap="butt" />
  </NavIcon>
);

export const TeamsIcon = () => (
  <NavIcon>
    <circle cx="5" cy="5" r="2.2" />
    <circle cx="10" cy="4.5" r="1.8" />
    <path d="M1.5 12c0-1.9 1.6-3.4 3.5-3.4s3.5 1.5 3.5 3.4M8.5 11.5c0-1.4 1.2-2.6 2.6-2.6s2.4 1.1 2.4 2.5" />
  </NavIcon>
);

export const AnalyticsIcon = () => (
  <NavIcon>
    <path d="M2 12V7M5.5 12V5M9 12V8M12.5 12V3" strokeWidth={1.5} />
  </NavIcon>
);

export const SettingsIcon = () => (
  <NavIcon>
    <path d="M2 4h6M11 4h1M2 10h1M6 10h6" />
    <circle cx="9.5" cy="4" r="1.5" />
    <circle cx="4.5" cy="10" r="1.5" />
  </NavIcon>
);

export const HelpIcon = () => (
  <NavIcon>
    <circle cx="7" cy="7" r="5.5" />
    <path d="M5.4 5.5a1.7 1.7 0 1 1 2.4 1.6c-.5.3-.8.6-.8 1.2M7 10.2v.1" />
  </NavIcon>
);

export const CheckIcon = (props) => (
  <Icon {...props}>
    <path d="M2.5 6.5 5 9l4.5-5.5" />
  </Icon>
);

export const ArrowLeftIcon = (props) => (
  <Icon {...props}>
    <path d="M10 6H2" />
    <path d="M5 3 2 6l3 3" />
  </Icon>
);

export const EditIcon = (props) => (
  <Icon {...props}>
    <path d="M7.5 2.5l2 2L4 10l-2.5.5L2 8z" />
  </Icon>
);
