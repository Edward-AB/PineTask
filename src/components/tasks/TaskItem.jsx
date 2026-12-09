import { memo, useState } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import { slotToTime } from '../../utils/slots.js';
import { getTaskColor, getDeadlineColor } from '../../utils/colors.js';
import { beginTaskDrag, endTaskDrag } from '../../utils/taskDrag.js';
import Checkbox from '../shared/Checkbox.jsx';
import PriorityTag from '../shared/PriorityTag.jsx';
import { NoteIcon, UnscheduleIcon, ArrowRightIcon, CloseIcon } from '../icons/index.jsx';
import TaskEditor from './TaskEditor.jsx';

const actionButton = (theme) => ({
  width: 26,
  height: 26,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 6,
  border: `0.5px solid ${theme.border}`,
  background: 'transparent',
  cursor: 'pointer',
  flexShrink: 0,
  padding: 0,
  lineHeight: 1,
});

/** One row in the task list. Action buttons appear on hover (`.ta` in globals.css). */
function TaskItem({
  task,
  deadlines,
  projects,
  onToggle,
  onDelete,
  onNote,
  onUpdate,
  onMove,
  onUnschedule,
}) {
  const { theme } = useTheme();
  const [editing, setEditing] = useState(false);

  const color = getTaskColor(task, deadlines, theme);
  const priorityColor = theme.priority[task.priority || 'none'];
  const deadline = task.deadlineId ? deadlines.find((d) => d.id === task.deadlineId) : null;
  const deadlineColor = deadline ? getDeadlineColor(deadline, theme) : null;
  const hasNote = !!task.note?.trim();
  const isScheduled = task.slot != null;
  const draggable = !isScheduled && !editing;
  const ab = actionButton(theme);

  return (
    <div
      className="trow"
      data-task-id={task.id}
      draggable={draggable}
      onDragStart={draggable ? (e) => beginTaskDrag(e, task, color) : undefined}
      onDragEnd={endTaskDrag}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 7,
        borderRadius: '0 8px 8px 0',
        background: color.bg + '88',
        padding: '5px 8px',
        marginBottom: 5,
        cursor: draggable ? 'grab' : 'default',
        userSelect: editing ? 'auto' : 'none',
        boxSizing: 'border-box',
        borderTop: `0.5px solid ${color.border}`,
        borderRight: `0.5px solid ${color.border}`,
        borderBottom: `0.5px solid ${color.border}`,
        borderLeft: `3px solid ${priorityColor.dot}`,
      }}
    >
      <Checkbox
        checked={task.done}
        onChange={() => onToggle(task.id)}
        label={`Mark "${task.text}" as ${task.done ? 'not done' : 'done'}`}
        ringColor={color.dot}
      />

      <div style={{ flex: 1, minWidth: 0 }}>
        {editing ? (
          <TaskEditor
            task={task}
            deadlines={deadlines}
            projects={projects}
            onCancel={() => setEditing(false)}
            onSave={(changes) => {
              if (Object.keys(changes).length > 0) onUpdate(task.id, changes);
              setEditing(false);
            }}
          />
        ) : (
          <div>
            <div
              style={{
                fontSize: 12,
                color: task.done ? theme.textTertiary : color.text,
                textDecoration: task.done ? 'line-through' : 'none',
                lineHeight: 1.3,
                wordBreak: 'break-word',
              }}
            >
              {task.text}
            </div>
            <div
              style={{
                display: 'flex',
                gap: 7,
                marginTop: 3,
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              <PriorityTag priority={task.priority} />
              <span style={{ fontSize: 10, color: theme.textTertiary }}>{task.duration * 15}m</span>
              {isScheduled && (
                <span style={{ fontSize: 10, color: theme.textTertiary }}>
                  {slotToTime(task.slot)}
                </span>
              )}
              {hasNote && (
                <button
                  type="button"
                  aria-label="Open note"
                  onClick={() => onNote(task.id)}
                  style={{
                    cursor: 'pointer',
                    display: 'inline-flex',
                    color: color.dot,
                    padding: 0,
                  }}
                >
                  <NoteIcon filled />
                </button>
              )}
              {deadline && (
                <span
                  style={{
                    fontSize: 10,
                    padding: '0px 6px',
                    borderRadius: 20,
                    background: deadlineColor.bg,
                    color: deadlineColor.text,
                    border: `0.5px solid ${deadlineColor.border}`,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {deadline.title}
                </span>
              )}
              {task.team && (
                <span
                  style={{
                    fontSize: 9,
                    padding: '1px 6px',
                    borderRadius: 20,
                    background: theme.bgSecondary,
                    color: theme.textSecondary,
                    border: `0.5px solid ${theme.border}`,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: '50%',
                      background: task.team.color || theme.accent,
                    }}
                  />
                  {task.team.name}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {!editing && (
        <div
          className="ta"
          style={{ display: 'flex', gap: 3, flexShrink: 0, alignItems: 'center' }}
        >
          <button
            type="button"
            onClick={() => setEditing(true)}
            style={{ ...ab, fontSize: 10, color: theme.textSecondary, fontWeight: 500 }}
          >
            Edit
          </button>
          <button
            type="button"
            aria-label={hasNote ? 'Open note' : 'Add note'}
            title="Note"
            onClick={() => onNote(task.id)}
            style={{ ...ab, color: color.dot }}
          >
            <NoteIcon filled={hasNote} size={11} />
          </button>
          {isScheduled ? (
            <button
              type="button"
              aria-label="Unschedule"
              title="Unschedule"
              onClick={() => onUnschedule(task.id)}
              style={{ ...ab, color: theme.textSecondary }}
            >
              <UnscheduleIcon />
            </button>
          ) : (
            <button
              type="button"
              aria-label="Move to the next day"
              title="Move to the next day"
              onClick={() => onMove(task.id)}
              style={{ ...ab, color: theme.textSecondary }}
            >
              <ArrowRightIcon />
            </button>
          )}
          <button
            type="button"
            aria-label="Delete task"
            title="Delete"
            onClick={() => onDelete(task.id)}
            style={{ ...ab, color: theme.danger }}
          >
            <CloseIcon />
          </button>
        </div>
      )}
    </div>
  );
}

export default memo(TaskItem);
