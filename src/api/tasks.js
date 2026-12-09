import { apiGet, apiPost, apiPatch, apiDelete } from './client.js';
import { taskFromApi, taskToApi, unwrap, unwrapList } from './mappers.js';

export async function listTasks(from, to) {
  return unwrapList(await apiGet(`/api/tasks?from=${from}&to=${to}`)).map(taskFromApi);
}

export async function createTask(task) {
  return taskFromApi(unwrap(await apiPost('/api/tasks', taskToApi(task))));
}

/** PATCH a task and return the saved row, so callers can reconcile with the server. */
export async function updateTask(id, changes) {
  return taskFromApi(unwrap(await apiPatch(`/api/tasks/${id}`, taskToApi(changes))));
}

export async function deleteTask(id) {
  await apiDelete(`/api/tasks/${id}`);
}

export async function assignTaskToTeam(id, teamId) {
  await apiPost(`/api/tasks/${id}/assign`, { teamId });
}
