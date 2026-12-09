import { isMember } from '../../_helpers/teams.js';
import { badRequest, forbidden, notFound, serverError } from '../../_helpers/http.js';

// GET  /api/projects/:id/team — current team assignment(s)
// POST /api/projects/:id/team — assign to a team. body { teamId }

export async function onRequestGet({ env, data, params }) {
  try {
    // Must own the project or be a member of an assigned team
    const proj = await env.DB.prepare('SELECT user_id FROM projects WHERE id = ?')
      .bind(params.id)
      .first();
    if (!proj) return notFound('Project not found');

    const rows = await env.DB.prepare(
      `
      SELECT pta.id, pta.team_id, pta.assigned_by, pta.created_at,
             t.name AS team_name, t.color AS team_color
      FROM project_team_assignments pta
      JOIN teams t ON t.id = pta.team_id
      WHERE pta.project_id = ?
    `,
    )
      .bind(params.id)
      .all();

    const isOwner = proj.user_id === data.userId;
    let canView = isOwner;
    if (!canView) {
      for (const r of rows.results) {
        if (await isMember(env.DB, r.team_id, data.userId)) {
          canView = true;
          break;
        }
      }
    }
    if (!canView) return forbidden('Forbidden');
    return Response.json({ data: rows.results });
  } catch (e) {
    return serverError();
  }
}

export async function onRequestPost({ request, env, data, params }) {
  try {
    const body = await request.json();
    const { teamId } = body;
    if (!teamId) return badRequest('teamId required');

    const proj = await env.DB.prepare('SELECT user_id FROM projects WHERE id = ?')
      .bind(params.id)
      .first();
    if (!proj) return notFound('Project not found');
    if (proj.user_id !== data.userId) return forbidden('Forbidden');

    const member = await isMember(env.DB, teamId, data.userId);
    if (!member) return forbidden('Not a member of that team');

    const dup = await env.DB.prepare(
      'SELECT id FROM project_team_assignments WHERE project_id = ? AND team_id = ?',
    )
      .bind(params.id, teamId)
      .first();
    if (dup) return Response.json({ data: { id: dup.id, team_id: teamId } });

    const id = crypto.randomUUID();
    await env.DB.prepare(
      `
      INSERT INTO project_team_assignments (id, project_id, team_id, assigned_by, created_at)
      VALUES (?, ?, ?, ?, ?)
    `,
    )
      .bind(id, params.id, teamId, data.userId, Date.now())
      .run();

    return Response.json({ data: { id, team_id: teamId } }, { status: 201 });
  } catch (e) {
    return serverError();
  }
}
