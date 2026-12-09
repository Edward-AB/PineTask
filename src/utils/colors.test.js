import { describe, it, expect } from 'vitest';
import { getTaskColor } from './colors.js';
import { forest } from '../styles/theme.js';

const deadlines = [{ id: 'd1', color_idx: 2 }];

describe('getTaskColor', () => {
  it('uses the task colour when there is no deadline', () => {
    expect(getTaskColor({ color_id: 'green' }, deadlines, forest).id).toBe('green');
  });

  it('lets the deadline colour win over the task colour', () => {
    expect(getTaskColor({ color_id: 'green', deadline_id: 'd1' }, deadlines, forest)).toBe(
      forest.deadline[2],
    );
  });

  it('falls back to the task colour when the deadline is unknown', () => {
    expect(getTaskColor({ color_id: 'brown', deadline_id: 'gone' }, deadlines, forest).id).toBe(
      'brown',
    );
  });

  it('falls back to white', () => {
    expect(getTaskColor({}, deadlines, forest)).toBe(forest.taskColor[0]);
    expect(getTaskColor({ color_id: 'nope' }, deadlines, forest)).toBe(forest.taskColor[0]);
  });
});
