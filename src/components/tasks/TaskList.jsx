import { useMemo, useRef, useState } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import { todayKey } from '../../utils/dates.js';
import { getDeadlineColor } from '../../utils/colors.js';
import { sortForList } from '../../utils/taskSort.js';
import useFlipList from '../../hooks/useFlipList.js';
import Card from '../shared/Card.jsx';
import Divider from '../shared/Divider.jsx';
import EmptyState from '../shared/EmptyState.jsx';
import SectionLabel from '../shared/SectionLabel.jsx';
import DeadlineItem from '../deadlines/DeadlineItem.jsx';
import TaskItem from './TaskItem.jsx';

/**
 * The middle column: deadline sections for the day, then unscheduled and scheduled
 * tasks. Dropping a task here sends it back to Unscheduled.
 */
export default function TaskList({
  dayKey,
  dayTasks,
  allTasks,
  deadlines,
  projects,
  onToggle,
  onDelete,
  onNote,
  onUpdate,
  onMove,
  onUnschedule,
  onEditDeadline,
}) {
  const { theme } = useTheme();
  const [dropTarget, setDropTarget] = useState(false);
  const [expandedDeadline, setExpandedDeadline] = useState(null);

  // Ticked tasks glide to the bottom of their section instead of jumping.
  const listRef = useRef(null);
  useFlipList(listRef);

  const { unscheduled, scheduled } = useMemo(
    () => ({
      unscheduled: sortForList(dayTasks.filter((t) => t.slot == null)),
      scheduled: sortForList(
        dayTasks.filter((t) => t.slot != null),
        { bySlot: true },
      ),
    }),
    [dayTasks],
  );

  // Deadline sections for the selected day.
  const sections = useMemo(() => {
    const today = todayKey();
    const tasksFor = (id) => allTasks.filter((t) => t.deadlineId === id);
    const scheduledTodayFor = (id) => dayTasks.filter((t) => t.deadlineId === id && t.slot != null);

    const dueToday = deadlines.filter((d) => d.dueDate === dayKey);
    const dueTodayIds = new Set(dueToday.map((d) => d.id));
    const withTasksToday = deadlines.filter(
      (d) => !dueTodayIds.has(d.id) && scheduledTodayFor(d.id).length > 0,
    );
    // Overdue deadlines with open tasks follow you onto today and later days.
    const overdue =
      dayKey >= today
        ? deadlines.filter((d) => {
            if (!d.dueDate || d.dueDate >= today) return false;
            const linked = tasksFor(d.id);
            return linked.length > 0 && !linked.every((t) => t.done);
          })
        : [];

    return [
      {
        key: 'overdue',
        label: 'Overdue',
        color: theme.danger,
        dot: theme.danger,
        items: overdue,
        tasksFor,
      },
      { key: 'due', label: 'Due today', dot: theme.accent, items: dueToday, tasksFor },
      {
        key: 'scheduled',
        label: 'Deadline tasks scheduled today',
        dot: theme.accentBorder,
        items: withTasksToday,
        tasksFor: scheduledTodayFor,
      },
    ].filter((s) => s.items.length > 0);
  }, [deadlines, allTasks, dayTasks, dayKey, theme]);

  const itemProps = {
    deadlines,
    projects,
    onToggle,
    onDelete,
    onNote,
    onUpdate,
    onMove,
    onUnschedule,
  };

  return (
    <Card
      ref={listRef}
      className="col-scroll"
      padding="12px 14px"
      onDragOver={(e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        if (!dropTarget) setDropTarget(true);
      }}
      onDragLeave={() => setDropTarget(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDropTarget(false);
        const taskId = e.dataTransfer.getData('text/plain');
        if (taskId) onUnschedule(taskId);
      }}
      style={{
        overflowY: 'auto',
        maxHeight: 'calc(100vh - 280px)',
        position: 'relative',
        borderColor: dropTarget ? theme.accent : theme.border,
      }}
    >
      {sections.map((section) => (
        <div key={section.key}>
          <SectionLabel color={section.color} dot={section.dot} marginBottom={6}>
            {section.label}
          </SectionLabel>
          {section.items.map((deadline) => (
            <DeadlineItem
              key={deadline.id}
              deadline={deadline}
              color={getDeadlineColor(deadline, theme)}
              tasks={section.tasksFor(deadline.id)}
              expanded={expandedDeadline === deadline.id}
              onToggle={() =>
                setExpandedDeadline(expandedDeadline === deadline.id ? null : deadline.id)
              }
              onSave={onEditDeadline}
            />
          ))}
          <Divider />
        </div>
      ))}

      {dayTasks.length === 0 && (
        <EmptyState
          compact
          title="Nothing planned yet"
          description="Add a task above to get started."
        />
      )}
      {dayTasks.length > 0 && unscheduled.length === 0 && (
        <div style={{ fontSize: 12, color: theme.textTertiary, padding: '4px 0', marginBottom: 6 }}>
          All tasks scheduled!
        </div>
      )}

      {unscheduled.length > 0 && (
        <>
          <SectionLabel marginBottom={6}>Unscheduled · {unscheduled.length}</SectionLabel>
          {unscheduled.map((t) => (
            <TaskItem key={t.id} task={t} {...itemProps} />
          ))}
        </>
      )}

      {scheduled.length > 0 && (
        <div>
          <Divider />
          <SectionLabel marginBottom={6}>Scheduled · {scheduled.length}</SectionLabel>
          {scheduled.map((t) => (
            <TaskItem key={t.id} task={t} {...itemProps} />
          ))}
        </div>
      )}
    </Card>
  );
}
