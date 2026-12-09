import { describe, it, expect } from 'vitest';
import { getTaskColor, getDeadlineColor } from './colors.js';
import { forest } from '../styles/theme.js';

const deadlines = [{ id: 'd1', colorIdx: 2 }];

describe('getTaskColor', () => {
  it('uses the task colour when there is no deadline', () => {
    expect(getTaskColor({ colorId: 'green' }, deadlines, forest).id).toBe('green');
  });

  it('lets the deadline colour win over the task colour', () => {
    expect(getTaskColor({ colorId: 'green', deadlineId: 'd1' }, deadlines, forest)).toBe(
      forest.deadline[2],
    );
  });

  it('falls back to the task colour when the deadline is unknown', () => {
    expect(getTaskColor({ colorId: 'brown', deadlineId: 'gone' }, deadlines, forest).id).toBe(
      'brown',
    );
  });

  it('falls back to white', () => {
    expect(getTaskColor({}, deadlines, forest)).toBe(forest.taskColor[0]);
    expect(getTaskColor({ colorId: 'nope' }, deadlines, forest)).toBe(forest.taskColor[0]);
  });

  it('wraps deadline colour indexes', () => {
    expect(getDeadlineColor({ colorIdx: 7 }, forest)).toBe(forest.deadline[1]);
    expect(getDeadlineColor({}, forest)).toBe(forest.deadline[0]);
  });
});
