/**
 * Tiny in-memory caches so returning to a page paints the last data at once while a
 * background request revalidates it. Everything is dropped when the signed-in user changes.
 */
const caches = new Set();

export function createCache() {
  const cache = new Map();
  caches.add(cache);
  return cache;
}

export function clearAllCaches() {
  caches.forEach((cache) => cache.clear());
}
