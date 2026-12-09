import { forbidden, notFound, serverError } from '../../../_helpers/http.js';

// DELETE /api/projects/:id/team/:teamId — unassign

export async function onRequestDelete({ env, data, params }) {
  try {
    const proj = await env.DB.prepare('SELECT user_id FROM projects WHERE id = ?')
      .bind(params.id)
      .first();
    if (!proj) return notFound('Project not found');
    if (proj.user_id !== data.userId) return forbidden('Forbidden');

    const result = await env.DB.prepare(
      'DELETE FROM project_team_assignments WHERE project_id = ? AND team_id = ?',
    )
      .bind(params.id, params.teamId)
      .run();
    if (!result.meta.changes) return notFound('Assignment not found');
    return Response.json({ data: { removed: true } });
  } catch (e) {
    return serverError();
  }
}
