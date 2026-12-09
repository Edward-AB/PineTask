import { createContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { forest, dark } from '../styles/theme.js';
import { THEME_KEY } from '../constants/index.js';

export const ThemeContext = createContext();

const THEME_FADE_MS = 350;

/** Inject theme tokens as CSS custom properties on <html> */
function applyThemeVars(theme) {
  const root = document.documentElement;
  root.style.setProperty('--bg', theme.bg);
  root.style.setProperty('--bg-secondary', theme.bgSecondary);
  root.style.setProperty('--bg-tertiary', theme.bgTertiary);
  root.style.setProperty('--surface', theme.surface);
  root.style.setProperty('--surface-alt', theme.surfaceAlt);
  root.style.setProperty('--border', theme.border);
  root.style.setProperty('--border-light', theme.borderLight);
  root.style.setProperty('--border-focus', theme.borderFocus);
  root.style.setProperty('--text-primary', theme.textPrimary);
  root.style.setProperty('--text-secondary', theme.textSecondary);
  root.style.setProperty('--text-tertiary', theme.textTertiary);
  root.style.setProperty('--accent', theme.accent);
  root.style.setProperty('--accent-bg', theme.accentBg);
  root.style.setProperty('--accent-text', theme.accentText);
  root.style.setProperty('--accent-border', theme.accentBorder);
  root.style.setProperty('--accent-btn', theme.accentBtn);
  root.style.setProperty('--accent-btn-text', theme.accentBtnText);
  root.style.setProperty('--header-bg', theme.headerBg);
  root.style.setProperty('--header-border', theme.headerBorder);
  root.style.setProperty('--header-text', theme.headerText);
  root.style.setProperty('--danger', theme.danger);
  root.style.setProperty('--success', theme.success);
  root.style.setProperty('--skeleton-from', theme.skeletonFrom);
  root.style.setProperty('--skeleton-to', theme.skeletonTo);
}

export function ThemeProvider({ children }) {
  const [themeMode, setThemeMode] = useState(() => {
    return localStorage.getItem(THEME_KEY) || 'forest';
  });

  const fadeTimer = useRef(null);
  const theme = themeMode === 'dark' ? dark : forest;

  useEffect(() => {
    applyThemeVars(theme);
    localStorage.setItem(THEME_KEY, themeMode);
  }, [themeMode, theme]);

  const toggleTheme = useCallback(() => {
    // Fade colours only while switching (see `html.theme-fading` in globals.css).
    const root = document.documentElement;
    root.classList.add('theme-fading');
    clearTimeout(fadeTimer.current);
    fadeTimer.current = setTimeout(() => root.classList.remove('theme-fading'), THEME_FADE_MS);
    setThemeMode((m) => (m === 'forest' ? 'dark' : 'forest'));
  }, []);

  // A stable value, so theme consumers only re-render when the theme changes.
  const value = useMemo(() => ({ theme, themeMode, toggleTheme }), [theme, themeMode, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
