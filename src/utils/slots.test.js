import { describe, it, expect } from 'vitest';
import { slotToTime, timeToSlot } from './slots.js';

describe('slots', () => {
  it('converts a slot to HH:MM', () => {
    expect(slotToTime(0)).toBe('00:00');
    expect(slotToTime(32)).toBe('08:00');
    expect(slotToTime(33)).toBe('08:15');
    expect(slotToTime(95)).toBe('23:45');
  });

  it('converts HH:MM to a slot, rounding down to the quarter hour', () => {
    expect(timeToSlot('08:00')).toBe(32);
    expect(timeToSlot('08:29')).toBe(33);
    expect(timeToSlot('23:45')).toBe(95);
  });

  it('round-trips', () => {
    for (const s of [0, 1, 47, 95]) expect(timeToSlot(slotToTime(s))).toBe(s);
  });
});
