/**
 * Response helpers shared by the API handlers, so every error has the same JSON
 * shape: `{ "error": "<message>" }` with the matching HTTP status.
 */
export const json = (data, status = 200) => Response.json(data, { status });

export const errorResponse = (message, status) => Response.json({ error: message }, { status });

export const badRequest = (message) => errorResponse(message, 400);
export const forbidden = (message = 'Forbidden') => errorResponse(message, 403);
export const notFound = (message = 'Not found') => errorResponse(message, 404);
export const conflict = (message) => errorResponse(message, 409);
export const serverError = () => errorResponse('Internal server error', 500);
