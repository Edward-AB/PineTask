import { isAdmin } from '../../../_helpers/teams.js';
import { forbidden, notFound, serverError } from '../../../_helpers/http.js';

// DELETE /api/teams/:id/invitations/:inviteId — revoke a pending invite

export async function onRequestDelete({ env, data, params }) {
  try {
    const admin = await isAdmin(env.DB, params.id, data.userId);
    if (!admin) return forbidden('Forbidden');

    const result = await env.DB.prepare(
      "DELETE FROM team_invitations WHERE id = ? AND team_id = ? AND status = 'pending'",
    )
      .bind(params.inviteId, params.id)
      .run();

    if (!result.meta.changes) return notFound('Invitation not found');
    return Response.json({ data: { revoked: true } });
  } catch (e) {
    return serverError();
  }
}
