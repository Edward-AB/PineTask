import { notFound, serverError } from '../_helpers/http.js';

export async function onRequestDelete({ env, data, params }) {
  try {
    const result = await env.DB.prepare('DELETE FROM blocked_times WHERE id = ? AND user_id = ?')
      .bind(params.id, data.userId)
      .run();

    if (!result.meta.changes) {
      return notFound('Blocked time not found');
    }
    return Response.json({ data: { id: params.id, deleted: true } });
  } catch (e) {
    return serverError();
  }
}
