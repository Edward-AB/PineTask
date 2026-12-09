import { useEffect, useState } from 'react';
import { createCache } from '../api/cache.js';
import { useToast } from './useToast.js';

const cache = createCache();

/**
 * Load a read-only list once, keep it in memory and revalidate it on every mount.
 * A failure shows a toast and leaves the last known list in place.
 */
export default function useCachedList(key, fetcher, errorMessage) {
  const { showToast } = useToast();
  const [items, setItems] = useState(() => cache.get(key) || []);

  useEffect(() => {
    let cancelled = false;
    fetcher()
      .then((list) => {
        cache.set(key, list);
        if (!cancelled) setItems(list);
      })
      .catch(() => {
        if (!cancelled && errorMessage) showToast(errorMessage, 'error');
      });
    return () => {
      cancelled = true;
    };
    // The fetcher is a module-level function, so the key alone identifies the resource.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return items;
}
