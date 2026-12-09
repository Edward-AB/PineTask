import { badRequest, serverError } from '../_helpers/http.js';

export async function onRequestPost({ request, env, data }) {
  try {
    const { taskIds } = await request.json();

    if (!Array.isArray(taskIds) || taskIds.length === 0) {
      return badRequest('taskIds array is required');
    }

    const stmts = taskIds.map((id, index) =>
      env.DB.prepare(
        'UPDATE tasks SET sort_order = ?, updated_at = ? WHERE id = ? AND user_id = ?',
      ).bind(index, Date.now(), id, data.userId),
    );

    await env.DB.batch(stmts);

    return Response.json({ data: { reordered: taskIds.length } });
  } catch (e) {
    return serverError();
  }
}
