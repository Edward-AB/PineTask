import { describe, it, expect } from 'vitest';
import { sortForList } from './taskSort.js';

const t = (id, done, slot = null) => ({ id, done, slot });
const ids = (list) => list.map((x) => x.id).join('');

describe('sortForList', () => {
  it('moves completed tasks to the bottom and keeps the given order otherwise', () => {
    expect(ids(sortForList([t('a', true), t('b', false), t('c', true), t('d', false)]))).toBe(
      'bdac',
    );
  });

  it('orders scheduled tasks by slot within the open and completed groups', () => {
    const list = [t('a', false, 40), t('b', true, 30), t('c', false, 32), t('d', true, 28)];
    expect(ids(sortForList(list, { bySlot: true }))).toBe('cadb');
  });

  it('does not mutate its input', () => {
    const list = [t('a', true), t('b', false)];
    sortForList(list);
    expect(ids(list)).toBe('ab');
  });
});
