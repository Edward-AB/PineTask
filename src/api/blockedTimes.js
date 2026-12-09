import { apiGet } from './client.js';
import { blockedTimeFromApi, unwrapList } from './mappers.js';

export async function listBlockedTimes() {
  return unwrapList(await apiGet('/api/blocked-times')).map(blockedTimeFromApi);
}
