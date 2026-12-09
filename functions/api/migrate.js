import { forbidden, errorResponse } from './_helpers/http.js';

export async function onRequestPost({ data }) {
  if (!data.isAdmin) {
    return forbidden('Forbidden');
  }

  return errorResponse('Not implemented', 501);
}
