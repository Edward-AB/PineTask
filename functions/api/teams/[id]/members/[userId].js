import { getTeamRole } from '../../../_helpers/teams.js';
import { badRequest, forbidden, notFound, serverError } from '../../../_helpers/http.js';

// DELETE /api/teams/:id/members/:userId — remove member or leave team
// PATCH /api/teams/:id/members/:userId — change role

export async function onRequestDelete({ env, data, params }) {
  try {
    const selfRole = await getTeamRole(env.DB, params.id, data.userId);
    if (!selfRole) return forbidden('Not a member');

    const targetRole = await getTeamRole(env.DB, params.id, params.userId);
    if (!targetRole) return notFound('Member not found');

    const isSelf = params.userId === data.userId;
    const canRemove =
      isSelf || selfRole === 'owner' || (selfRole === 'admin' && targetRole === 'member');

    if (!canRemove) return forbidden('Forbidden');
    if (!isSelf && targetRole === 'owner') {
      return forbidden('Cannot remove the owner');
    }
    if (isSelf && targetRole === 'owner') {
      return badRequest('Owner cannot leave their own team. Delete it instead.');
    }

    await env.DB.prepare('DELETE FROM team_members WHERE team_id = ? AND user_id = ?')
      .bind(params.id, params.userId)
      .run();

    return Response.json({ data: { removed: true } });
  } catch (e) {
    return serverError();
  }
}

export async function onRequestPatch({ request, env, data, params }) {
  try {
    const selfRole = await getTeamRole(env.DB, params.id, data.userId);
    if (selfRole !== 'owner') return forbidden('Only owner can change roles');
    if (params.userId === data.userId) return badRequest('Cannot change own role');

    const body = await request.json();
    const { role } = body;
    if (!['admin', 'member'].includes(role)) {
      return badRequest("role must be 'admin' or 'member'");
    }

    const target = await getTeamRole(env.DB, params.id, params.userId);
    if (!target) return notFound('Member not found');
    if (target === 'owner') return badRequest('Cannot demote the owner');

    await env.DB.prepare('UPDATE team_members SET role = ? WHERE team_id = ? AND user_id = ?')
      .bind(role, params.id, params.userId)
      .run();

    return Response.json({ data: { role } });
  } catch (e) {
    return serverError();
  }
}
