import { useState } from 'react';
import { useTheme } from '../../hooks/useTheme.js';
import { getDeadlineColor } from '../../utils/colors.js';
import Card from '../shared/Card.jsx';
import SectionLabel from '../shared/SectionLabel.jsx';
import DeadlineItem from './DeadlineItem.jsx';
import DeadlineForm from './DeadlineForm.jsx';

/**
 * The DEADLINES section: a scrollable list of deadline cards with the add form
 * underneath. `embedded` drops the card shell so it can sit inside another card.
 */
export default function DeadlineList({ deadlines, tasks, onAdd, onEdit, onDelete, embedded }) {
  const { theme } = useTheme();
  const [expandedId, setExpandedId] = useState(null);

  const content = (
    <>
      <SectionLabel>Deadlines</SectionLabel>
      <div style={{ overflowY: 'auto', maxHeight: 280, scrollbarWidth: 'none' }}>
        {deadlines.length === 0 && (
          <div style={{ fontSize: 12, color: theme.textTertiary, padding: '2px 0 10px' }}>
            No deadlines yet.
          </div>
        )}
        {deadlines.map((deadline) => (
          <DeadlineItem
            key={deadline.id}
            deadline={deadline}
            color={getDeadlineColor(deadline, theme)}
            tasks={tasks.filter((t) => t.deadlineId === deadline.id)}
            expanded={expandedId === deadline.id}
            onToggle={() => setExpandedId(expandedId === deadline.id ? null : deadline.id)}
            onSave={onEdit}
            onRemove={() => onDelete(deadline.id)}
          />
        ))}
      </div>
      <DeadlineForm onAdd={onAdd} />
    </>
  );

  return embedded ? content : <Card padding={14}>{content}</Card>;
}
