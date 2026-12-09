import { describe, it, expect } from 'vitest';
import { computeColumns } from './calendar.js';

const t = (id, slot, duration) => ({ id, slot, duration });

describe('computeColumns', () => {
  it('gives a lone task one full-width column', () => {
    expect(computeColumns([t('a', 32, 4)])).toEqual({ a: { col: 0, total: 1 } });
  });

  it('keeps back-to-back tasks in the same column', () => {
    const cols = computeColumns([t('a', 32, 2), t('b', 34, 2)]);
    expect(cols.a).toEqual({ col: 0, total: 1 });
    expect(cols.b).toEqual({ col: 0, total: 1 });
  });

  it('puts two overlapping tasks side by side', () => {
    const cols = computeColumns([t('a', 32, 4), t('b', 34, 4)]);
    expect(cols.a).toEqual({ col: 0, total: 2 });
    expect(cols.b).toEqual({ col: 1, total: 2 });
  });

  it('handles three tasks that all overlap', () => {
    const cols = computeColumns([t('a', 32, 8), t('b', 32, 4), t('c', 34, 2)]);
    expect(cols.a).toEqual({ col: 0, total: 3 });
    expect(cols.b).toEqual({ col: 1, total: 3 });
    expect(cols.c).toEqual({ col: 2, total: 3 });
  });

  it('reuses a freed column in a chain of overlaps', () => {
    // a overlaps b, b overlaps c, but a and c do not touch.
    const cols = computeColumns([t('a', 32, 4), t('b', 34, 4), t('c', 37, 2)]);
    expect(cols.a).toEqual({ col: 0, total: 2 });
    expect(cols.b).toEqual({ col: 1, total: 2 });
    expect(cols.c).toEqual({ col: 0, total: 2 });
  });

  it('does not depend on input order', () => {
    const cols = computeColumns([t('b', 34, 4), t('a', 32, 4)]);
    expect(cols.a.col).toBe(0);
    expect(cols.b.col).toBe(1);
  });

  it('returns an empty map for no tasks', () => {
    expect(computeColumns([])).toEqual({});
  });
});
