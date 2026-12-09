/** The user's font preference (Settings → Appearance), applied to the whole app. */
export const FONT_STACKS = {
  default:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', Roboto, Oxygen, Ubuntu, sans-serif",
  classic: "Georgia, 'Times New Roman', Times, serif",
};

const FONT_KEY = 'pt_font';

/** Set the font on <html> and remember it, so the next visit starts in the right font. */
export function applyFontPreference(preference) {
  const key = preference in FONT_STACKS ? preference : 'default';
  document.documentElement.style.fontFamily = FONT_STACKS[key];
  localStorage.setItem(FONT_KEY, key);
}

/** Apply the remembered font before the first paint. */
export function applyStoredFontPreference() {
  const stored = localStorage.getItem(FONT_KEY);
  if (stored) applyFontPreference(stored);
}

export function clearFontPreference() {
  document.documentElement.style.fontFamily = '';
  localStorage.removeItem(FONT_KEY);
}
