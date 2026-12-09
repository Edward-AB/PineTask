import { apiGet, apiPut } from './client.js';
import { unwrap } from './mappers.js';

/** The note text for a day ('' when there is none). */
export async function getDayNote(date) {
  return unwrap(await apiGet(`/api/day-notes?date=${date}`))?.content ?? '';
}

export async function saveDayNote(date, content) {
  return unwrap(await apiPut('/api/day-notes', { date, content }))?.content ?? '';
}
