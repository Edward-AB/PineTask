import { useCallback, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme.js';
import { useNarrow } from '../hooks/useNarrow.js';
import { useDate } from '../contexts/DateContext.jsx';
import useKeyboardShortcuts from '../hooks/useKeyboardShortcuts.js';
import useTeams from '../hooks/useTeams.js';
import useDayTasks from '../hooks/useDayTasks.js';
import useDeadlines from '../hooks/useDeadlines.js';
import useDayNote from '../hooks/useDayNote.js';
import useCachedList from '../hooks/useCachedList.js';
import useCelebration from '../hooks/useCelebration.js';
import { listProjects } from '../api/projects.js';
import { listBlockedTimes } from '../api/blockedTimes.js';
import { dateKey, getMonday, addDays } from '../utils/dates.js';
import { playTick } from '../utils/sounds.js';

import GreetingCard from '../components/dashboard/GreetingCard.jsx';
import DayNoteCard from '../components/dashboard/DayNoteCard.jsx';
import CelebrationOverlay from '../components/dashboard/CelebrationOverlay.jsx';
import DashboardSkeleton from '../components/dashboard/DashboardSkeleton.jsx';
import OverviewCard from '../components/overview/OverviewCard.jsx';
import AddTaskForm from '../components/tasks/AddTaskForm.jsx';
import TaskList from '../components/tasks/TaskList.jsx';
import DeadlineList from '../components/deadlines/DeadlineList.jsx';
import DaySchedule from '../components/calendar/DaySchedule.jsx';
import NoteModal from '../components/notes/NoteModal.jsx';

export default function DashboardPage() {
  const { theme, toggleTheme } = useTheme();
  const narrow = useNarrow();
  const navigate = useNavigate();
  const taskInputRef = useRef(null);
  const { date, setDate } = useDate();
  const [calView, setCalView] = useState('week');
  const [noteTaskId, setNoteTaskId] = useState(null);

  // Tasks are loaded a week at a time so the week strip can show every day.
  const dayKey = dateKey(date);
  const monday = getMonday(date);
  const weekFrom = dateKey(monday);
  const weekTo = dateKey(addDays(monday, 6));

  const tasks = useDayTasks(weekFrom, weekTo);
  const deadlines = useDeadlines();
  const dayNote = useDayNote(dayKey);
  const projects = useCachedList('projects', listProjects, 'Could not load your projects.');
  const blockedTimes = useCachedList('blocked-times', listBlockedTimes);
  const { teams } = useTeams();

  const weekTasks = tasks.tasks;
  const dayTasks = useMemo(() => weekTasks.filter((t) => t.date === dayKey), [weekTasks, dayKey]);
  const noteTask = noteTaskId ? weekTasks.find((t) => t.id === noteTaskId) : null;
  const celebration = useCelebration(dayTasks, dayKey, !tasks.loading);

  useKeyboardShortcuts({
    onNewTask: () => taskInputRef.current?.focus(),
    onToggleTheme: toggleTheme,
    onPrevDay: () => setDate((d) => addDays(d, -1)),
    onNextDay: () => setDate((d) => addDays(d, 1)),
    onEscape: () => setNoteTaskId(null),
    onHelp: () => navigate('/help'),
  });

  // ── Actions ────────────────────────────────────────
  const { add, update, toggle, schedule, detachDeadline } = tasks;

  const addTask = useCallback(
    (task, options) => add({ ...task, date: dayKey }, options),
    [add, dayKey],
  );

  const toggleTask = useCallback(
    (id) => {
      playTick();
      toggle(id);
    },
    [toggle],
  );

  const scheduleTask = useCallback((id, slot) => schedule(id, slot, dayKey), [schedule, dayKey]);

  const saveTaskNote = (text) => {
    update(noteTaskId, { note: text });
    setNoteTaskId(null);
  };

  const removeDeadline = useCallback(
    async (id) => {
      if (await deadlines.remove(id)) detachDeadline(id);
    },
    [deadlines, detachDeadline],
  );

  if (tasks.loading && deadlines.loading && weekTasks.length === 0) {
    return <DashboardSkeleton narrow={narrow} />;
  }

  // ── Blocks shared by the narrow and wide layouts ───
  const greetingCard = (
    <GreetingCard
      date={date}
      onDateChange={setDate}
      tasks={dayTasks}
      weekTasks={weekTasks}
      deadlines={deadlines.deadlines}
      calView={calView}
      onCalViewChange={setCalView}
    />
  );

  const deadlineList = (embedded) => (
    <DeadlineList
      deadlines={deadlines.deadlines}
      tasks={weekTasks}
      onAdd={deadlines.add}
      onEdit={deadlines.update}
      onDelete={removeDeadline}
      embedded={embedded}
    />
  );

  // Keyed by day so a half-typed note is saved to its own day before the card resets.
  const dayNoteCard = <DayNoteCard key={dayKey} note={dayNote.note} onSave={dayNote.save} />;

  const addTaskForm = (
    <AddTaskForm
      onAdd={addTask}
      deadlines={deadlines.deadlines}
      projects={projects}
      teams={teams}
      inputRef={taskInputRef}
    />
  );

  const taskList = (
    <TaskList
      dayKey={dayKey}
      dayTasks={dayTasks}
      allTasks={weekTasks}
      deadlines={deadlines.deadlines}
      projects={projects}
      onToggle={toggleTask}
      onDelete={tasks.remove}
      onNote={setNoteTaskId}
      onUpdate={update}
      onMove={tasks.moveToNextDay}
      onUnschedule={tasks.unschedule}
      onEditDeadline={deadlines.update}
    />
  );

  const daySchedule = (
    <DaySchedule
      date={date}
      dayKey={dayKey}
      tasks={dayTasks}
      deadlines={deadlines.deadlines}
      blockedTimes={blockedTimes}
      onSchedule={scheduleTask}
      onToggle={toggleTask}
      onUpdate={update}
      onUnschedule={tasks.unschedule}
    />
  );

  const overlays = (
    <>
      {noteTask && (
        <NoteModal task={noteTask} onSave={saveTaskNote} onClose={() => setNoteTaskId(null)} />
      )}
      <CelebrationOverlay active={celebration.celebrating} onDone={celebration.dismiss} />
    </>
  );

  if (narrow) {
    return (
      <div style={{ padding: 12, maxWidth: 600, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {greetingCard}
          {addTaskForm}
          {taskList}
          {daySchedule}
          <OverviewCard tasks={dayTasks} />
          {deadlineList(false)}
          {dayNoteCard}
        </div>
        {overlays}
      </div>
    );
  }

  // The explicit height bounds the grid row, so each column scrolls on its own.
  return (
    <>
      <div
        style={{
          height: 'calc(100vh - 76px)',
          padding: '14px 20px',
          display: 'grid',
          gridTemplateColumns: '25% minmax(0,1fr) minmax(0,1fr)',
          gridTemplateRows: 'minmax(0, 1fr)',
          gap: 14,
          overflow: 'hidden',
        }}
      >
        <div
          className="col-scroll"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            overflowY: 'auto',
            paddingRight: 2,
            paddingBottom: 14,
            minHeight: 0,
          }}
        >
          {greetingCard}
          <div
            style={{
              background: theme.bgSecondary,
              border: `0.5px solid ${theme.border}`,
              borderRadius: theme.radius.md,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <OverviewCard tasks={dayTasks} embedded />
            <div
              style={{
                height: '0.5px',
                background: theme.hourRule,
                margin: '16px 0 14px 0',
                flexShrink: 0,
              }}
            />
            {deadlineList(true)}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>
          <div style={{ flexShrink: 0, marginBottom: 10 }}>{addTaskForm}</div>
          {taskList}
          {dayNoteCard}
        </div>

        {daySchedule}
      </div>
      {overlays}
    </>
  );
}
