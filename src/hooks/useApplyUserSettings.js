import { useEffect } from 'react';
import { apiGet } from '../api/client.js';
import { applyFontPreference } from '../utils/fonts.js';
import { useAuth } from './useAuth.js';

/**
 * Apply account-level display settings (currently the font) as soon as the user is
 * known, on every page, not only after visiting Settings.
 */
export default function useApplyUserSettings() {
  const { user } = useAuth();
  const userId = user?.id;

  useEffect(() => {
    if (!userId) return undefined;
    let cancelled = false;
    apiGet('/api/account/settings')
      .then((res) => {
        if (!cancelled) applyFontPreference(res?.data?.font_preference);
      })
      .catch(() => {
        // Not worth a toast: the remembered or default font stays in place.
      });
    return () => {
      cancelled = true;
    };
  }, [userId]);
}
