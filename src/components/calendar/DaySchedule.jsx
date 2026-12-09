import { useCallback, useLayoutEffect, useMemo, useRef } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import { todayKey } from '../../utils/dates.js';
import { computeColumns } from '../../utils/calendar.js';
import { getTaskColor, getDeadlineColor } from '../../utils/colors.js';
import { beginTaskDrag } from '../../utils/taskDrag.js';
import {
  SLOT_HEIGHT,
  HOUR_HEIGHT,
  CALENDAR_HEIGHT,
  CALENDAR_LABEL_WIDTH,
} from '../../constants/index.js';
import useScheduleDrag from '../../hooks/useScheduleDrag.js';
import Card from '../shared/Card.jsx';
import SectionLabel from '../shared/SectionLabel.jsx';
import ScheduleGrid from './ScheduleGrid.jsx';
import NowLine from './NowLine.jsx';
import CalendarTask from './CalendarTask.jsx';
import BlockedTimeSlot from './BlockedTimeSlot.jsx';

const MORNING_SCROLL_HOUR = 6;

/**
 * The right-hand column: a 24-hour day in 15-minute slots.
 *
 * Layers, back to front: ScheduleGrid (hours), blocked time, the drop ghost, the now
 * line, then the task pills. Drag and resize behaviour lives in useScheduleDrag.
 * A new overlay (working hours, an "up next" highlight) is one more layer here.
 */
export default function DaySchedule({
  date,
  dayKey,
  tasks,
  deadlines,
  blockedTimes,
  onSchedule,
  onToggle,
  onUpdate,
  onUnschedule,
}) {
  const { theme } = useTheme();
  const scrollRef = useRef(null);
  const drag = useScheduleDrag({ scrollRef, onSchedule, onUpdate });
  const { ghost, resizing, slotAt, startResize, onDragEnd } = drag;

  // Open on the morning. A layout effect sets the scroll before the first paint, so
  // there is no visible jump.
  useLayoutEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = MORNING_SCROLL_HOUR * HOUR_HEIGHT;
  }, []);

  const scheduled = useMemo(
    () =>
      tasks
        .filter((t) => t.slot != null)
        .map((t) =>
          resizing?.id === t.id ? { ...t, slot: resizing.slot, duration: resizing.duration } : t,
        ),
    [tasks, resizing],
  );
  const columns = useMemo(() => computeColumns(scheduled), [scheduled]);
  const dayBlocked = useMemo(
    () => blockedTimes.filter((b) => b.days.includes(date.getDay())),
    [blockedTimes, date],
  );

  const colorsRef = useRef({ deadlines, theme });
  colorsRef.current = { deadlines, theme };
  const handleTaskDragStart = useCallback(
    (event, task) => {
      const { deadlines: dls, theme: th } = colorsRef.current;
      // Remember where the pill was grabbed so it does not jump to the cursor on drop.
      beginTaskDrag(event, task, getTaskColor(task, dls, th), slotAt(event) - task.slot);
    },
    [slotAt],
  );

  const ghostColor = ghost ? getTaskColor(ghost.task, deadlines, theme) : null;

  return (
    <Card
      padding="16px 18px"
      style={{ borderRadius: 14, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
    >
      <SectionLabel style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
        Day schedule &mdash; drag tasks here
      </SectionLabel>

      <div
        ref={scrollRef}
        {...drag.dropZoneProps}
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: 'scroll',
          borderRadius: 12,
          border: `0.5px solid ${theme.border}`,
          background: theme.calBg,
        }}
      >
        <div style={{ position: 'relative', height: CALENDAR_HEIGHT, width: '100%' }}>
          <ScheduleGrid />

          {dayBlocked.map((block) => (
            <BlockedTimeSlot key={block.id} block={block} />
          ))}

          {ghost && (
            <div
              style={{
                position: 'absolute',
                left: CALENDAR_LABEL_WIDTH,
                right: 0,
                top: ghost.slot * SLOT_HEIGHT,
                height: ghost.task.duration * SLOT_HEIGHT,
                background: ghostColor.bg,
                border: `1.5px dashed ${ghostColor.border}`,
                borderRadius: 8,
                opacity: 0.8,
                pointerEvents: 'none',
                zIndex: 4,
              }}
            />
          )}

          {dayKey === todayKey() && <NowLine />}

          <div
            style={{
              position: 'absolute',
              left: CALENDAR_LABEL_WIDTH,
              right: 0,
              top: 0,
              bottom: 0,
            }}
          >
            {scheduled.map((task) => {
              const layout = columns[task.id] || { col: 0, total: 1 };
              const deadline = task.deadlineId
                ? deadlines.find((d) => d.id === task.deadlineId)
                : null;
              return (
                <CalendarTask
                  key={task.id}
                  task={task}
                  col={layout.col}
                  totalCols={layout.total}
                  color={getTaskColor(task, deadlines, theme)}
                  deadline={deadline}
                  deadlineColor={deadline ? getDeadlineColor(deadline, theme) : null}
                  onToggle={onToggle}
                  onUnschedule={onUnschedule}
                  onDragStart={handleTaskDragStart}
                  onDragEnd={onDragEnd}
                  onResizeStart={startResize}
                />
              );
            })}
          </div>
        </div>
      </div>
    </Card>
  );
}
