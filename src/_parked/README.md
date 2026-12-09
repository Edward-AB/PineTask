# Parked code

Half-built features that nothing imports yet. They are kept for objective 2 (finishing
features) instead of being deleted. Nothing in here is bundled, linted or tested, and
most of it still uses the old snake_case field names, so expect to adapt each file to
`src/api/mappers.js` when you bring it back.

| File | What it was for |
| --- | --- |
| `tasks/SubtaskList.jsx` | Subtasks / epics under a parent task (`parent_task_id`). |
| `tasks/MoveToDatePicker.jsx` | "Move to another day" picker for a task (today only "next day" exists). |
| `events/EventForm.jsx`, `events/EventItem.jsx` | Creating and listing calendar events (`/api/events`). |
| `calendar/CalendarEvent.jsx` | Drawing an event block in the day schedule. |
| `calendar/WorkingHours.jsx` | Shading the user's working hours in the day schedule. |
| `onboarding/*Step.jsx`, `onboarding/OnboardingProgress.jsx` | Step components for the onboarding questionnaire (the live `OnboardingPage` is one file). |
| `hooks/useEvents.js` | Fetch and mutate events. |
| `hooks/useBlockedTimes.js` | Create and delete blocked time (the dashboard only reads it today). |
