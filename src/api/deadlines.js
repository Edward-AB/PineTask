import { apiGet, apiPost, apiPatch, apiDelete } from './client.js';
import { deadlineFromApi, deadlineToApi, unwrap, unwrapList } from './mappers.js';

export async function listDeadlines() {
  return unwrapList(await apiGet('/api/deadlines')).map(deadlineFromApi);
}

export async function createDeadline(deadline) {
  return deadlineFromApi(unwrap(await apiPost('/api/deadlines', deadlineToApi(deadline))));
}

export async function updateDeadline(id, changes) {
  return deadlineFromApi(unwrap(await apiPatch(`/api/deadlines/${id}`, deadlineToApi(changes))));
}

export async function deleteDeadline(id) {
  await apiDelete(`/api/deadlines/${id}`);
}
