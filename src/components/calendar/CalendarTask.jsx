import { memo } from 'react';
import { slotToTime } from '../../utils/slots.js';
import { SLOT_HEIGHT } from '../../constants/index.js';
import Checkbox from '../shared/Checkbox.jsx';
import PriorityTag from '../shared/PriorityTag.jsx';
import { UnscheduleIcon } from '../icons/index.jsx';

const titleStyle = (task, color) => ({
  fontSize: 11,
  fontWeight: 500,
  color: task.done ? color.border : color.text,
  textDecoration: task.done ? 'line-through' : 'none',
  lineHeight: 1.2,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

/**
 * A task pill in the day schedule: one vertically centred row (as in v1) with the
 * title on the left and priority, time and deadline pinned right.
 *
 * Layout props: `col` / `totalCols` place it among overlapping tasks.
 * Hit targets: the resize handles (.rh / .rh-top) sit under the checkbox and
 * unschedule button (.cpill-hit) so short pills stay easy to tick and drag.
 */
function CalendarTask({
  task,
  col,
  totalCols,
  color,
  deadline,
  deadlineColor,
  onToggle,
  onUnschedule,
  onDragStart,
  onDragEnd,
  onResizeStart,
}) {
  const height = Math.max(task.duration * SLOT_HEIGHT, SLOT_HEIGHT);
  const colPct = 100 / Math.max(totalCols, 1);
  const narrow = colPct <= 55;
  const oneSlot = height <= SLOT_HEIGHT;
  // A narrow side-by-side pill only has room for a second line from 45 minutes up.
  const stacked = narrow && height >= SLOT_HEIGHT * 3;

  const handleBar = (
    <div
      style={{ width: 20, height: 2.5, borderRadius: 2, background: color.border, opacity: 0.9 }}
    />
  );
  const time = (
    <span style={{ fontSize: 9, color: color.dot, whiteSpace: 'nowrap' }}>
      {slotToTime(task.slot)}&middot;{task.duration * 15}m
    </span>
  );

  return (
    <div
      className={`cpill trow${oneSlot ? ' cpill-1slot' : ''}`}
      data-task-id={task.id}
      draggable
      onDragStart={(e) => onDragStart(e, task)}
      onDragEnd={onDragEnd}
      style={{
        position: 'absolute',
        left: `calc(${col * colPct}% + 2px)`,
        width: `calc(${colPct}% - 4px)`,
        top: task.slot * SLOT_HEIGHT,
        height,
        background: color.bg,
        border: `1px solid ${color.border}`,
        borderRadius: 9,
        padding: '0 6px',
        cursor: 'grab',
        display: 'flex',
        alignItems: 'center',
        gap: 3,
        overflow: 'hidden',
      }}
    >
      {/* A one-slot pill is too short for two handles. */}
      {!oneSlot && (
        <div className="rh-top" onMouseDown={(e) => onResizeStart(e, task, 'top')}>
          {handleBar}
        </div>
      )}

      <Checkbox
        className="cpill-hit"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        label={`Mark "${task.text}" as ${task.done ? 'not done' : 'done'}`}
        ringColor={color.dot}
        size={12}
      />

      {stacked ? (
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={titleStyle(task, color)}>{task.text}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 3, overflow: 'hidden' }}>
            <PriorityTag priority={task.priority} />
            {time}
          </div>
        </div>
      ) : (
        <>
          <span style={{ ...titleStyle(task, color), flex: 1, minWidth: 0 }}>{task.text}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 3, flexShrink: 0 }}>
            {!narrow && <PriorityTag priority={task.priority} compact={oneSlot} />}
            {time}
            {!narrow && deadline && (
              <span
                style={{
                  padding: '1px 4px',
                  borderRadius: 5,
                  background: deadlineColor.bg,
                  color: deadlineColor.text,
                  border: `0.5px solid ${deadlineColor.border}`,
                  fontSize: 9,
                  whiteSpace: 'nowrap',
                  maxWidth: 110,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {deadline.title}
              </span>
            )}
          </div>
        </>
      )}

      <button
        type="button"
        className="cpill-hit"
        aria-label="Unschedule"
        title="Unschedule"
        onClick={(e) => {
          e.stopPropagation();
          onUnschedule(task.id);
        }}
        style={{ cursor: 'pointer', color: color.dot, padding: 0, flexShrink: 0, display: 'flex' }}
      >
        <UnscheduleIcon size={10} />
      </button>

      <div className="rh" onMouseDown={(e) => onResizeStart(e, task, 'bottom')}>
        {handleBar}
      </div>
    </div>
  );
}

export default memo(CalendarTask);
