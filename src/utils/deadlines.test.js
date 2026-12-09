import { describe, it, expect } from 'vitest';
import { validateDeadlineDates } from './deadlines.js';

describe('validateDeadlineDates', () => {
  it('requires both dates', () => {
    expect(validateDeadlineDates('', '2026-12-20')).toMatch(/start/);
    expect(validateDeadlineDates('2026-12-01', '')).toMatch(/due/);
  });

  it('rejects a start after the due date', () => {
    expect(validateDeadlineDates('2026-12-21', '2026-12-20')).toMatch(/cannot be after/);
  });

  it('accepts a same-day or earlier start', () => {
    expect(validateDeadlineDates('2026-12-20', '2026-12-20')).toBeNull();
    expect(validateDeadlineDates('2026-12-01', '2026-12-20')).toBeNull();
  });
});
