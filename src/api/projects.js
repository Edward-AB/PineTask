import { apiGet } from './client.js';
import { unwrapList } from './mappers.js';

/** Projects for pickers: the dashboard only needs `id` and `name`. */
export async function listProjects() {
  return unwrapList(await apiGet('/api/projects')).map((p) => ({ id: p.id, name: p.name }));
}
