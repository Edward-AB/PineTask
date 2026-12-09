import { memo } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import {
  CALENDAR_HOURS,
  CALENDAR_LABEL_WIDTH,
  HOUR_HEIGHT,
  SLOT_HEIGHT,
} from '../../constants/index.js';

const HOURS = Array.from({ length: CALENDAR_HOURS }, (_, i) => i);

/** The static background of the day schedule: hour labels, hour rules and quarter-hour dashes. */
function ScheduleGrid() {
  const { theme } = useTheme();
  return HOURS.map((hour) => (
    <div
      key={hour}
      style={{
        position: 'absolute',
        top: hour * HOUR_HEIGHT,
        left: 0,
        right: 0,
        height: HOUR_HEIGHT,
        display: 'flex',
        borderBottom: hour < CALENDAR_HOURS - 1 ? `0.5px solid ${theme.hourRule}` : 'none',
      }}
    >
      <div
        style={{
          width: CALENDAR_LABEL_WIDTH,
          flexShrink: 0,
          paddingTop: 4,
          paddingRight: 7,
          fontSize: 10,
          color: theme.textTertiary,
          textAlign: 'right',
        }}
      >
        {String(hour).padStart(2, '0')}:00
      </div>
      <div style={{ flex: 1, position: 'relative', borderLeft: `0.5px solid ${theme.hourRule}` }}>
        {[1, 2, 3].map((quarter) => (
          <div
            key={quarter}
            style={{
              position: 'absolute',
              top: quarter * SLOT_HEIGHT,
              left: 0,
              right: 0,
              borderTop: `0.5px dashed ${theme.dashLine}`,
              opacity: 0.7,
            }}
          />
        ))}
      </div>
    </div>
  ));
}

export default memo(ScheduleGrid);
