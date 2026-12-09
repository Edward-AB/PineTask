import { forbidden, notFound, serverError } from '../../../_helpers/http.js';

// DELETE /api/tasks/:id/assign/:assignmentId — remove an assignment

export async function onRequestDelete({ env, data, params }) {
  try {
    const task = await env.DB.prepare('SELECT user_id FROM tasks WHERE id = ?')
      .bind(params.id)
      .first();
    if (!task) return notFound('Task not found');
    if (task.user_id !== data.userId) {
      return forbidden('Forbidden');
    }

    const result = await env.DB.prepare('DELETE FROM task_assignments WHERE id = ? AND task_id = ?')
      .bind(params.assignmentId, params.id)
      .run();
    if (!result.meta.changes) return notFound('Assignment not found');
    return Response.json({ data: { removed: true } });
  } catch (e) {
    return serverError();
  }
}
