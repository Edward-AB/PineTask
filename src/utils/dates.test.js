import { describe, it, expect, vi, afterEach } from 'vitest';
import { dateKey, daysUntil, parseDate, getMonday, addDays, formatShortDate } from './dates.js';

afterEach(() => vi.useRealTimers());

describe('dates', () => {
  it('formats a date key with zero padding', () => {
    expect(dateKey(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('parses a key at noon so the day never shifts', () => {
    expect(dateKey(parseDate('2026-03-29'))).toBe('2026-03-29');
  });

  it('finds the Monday of the week, treating Sunday as the last day', () => {
    expect(dateKey(getMonday(new Date(2026, 11, 9)))).toBe('2026-12-07'); // Wednesday
    expect(dateKey(getMonday(new Date(2026, 11, 13)))).toBe('2026-12-07'); // Sunday
    expect(dateKey(getMonday(new Date(2026, 11, 7)))).toBe('2026-12-07'); // Monday
  });

  it('adds days across month and year ends without mutating', () => {
    const d = new Date(2026, 11, 31);
    expect(dateKey(addDays(d, 1))).toBe('2027-01-01');
    expect(dateKey(addDays(d, -31))).toBe('2026-11-30');
    expect(dateKey(d)).toBe('2026-12-31');
  });

  it('counts days until a date, negative when overdue', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 9, 9, 0, 0));
    // Whole calendar days: the answer is the same at 09:00 and at 23:00.
    expect(daysUntil('2026-12-09')).toBe(0);
    expect(daysUntil('2026-12-10')).toBe(1);
    vi.setSystemTime(new Date(2026, 11, 9, 23, 0, 0));
    expect(daysUntil('2026-12-09')).toBe(0);
    expect(daysUntil('2026-12-10')).toBe(1);
    expect(daysUntil('2026-12-01')).toBeLessThan(0);
    expect(daysUntil('')).toBeNull();
  });

  it('formats a short date', () => {
    expect(formatShortDate('2026-04-07')).toBe('7 Apr 2026');
    expect(formatShortDate('')).toBe('');
  });
});
