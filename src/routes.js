import { lazy } from 'react';

/**
 * Route-level code splitting. Every page except the landing page and the dashboard
 * loads on demand. `prefetchRoute` warms a page's chunk (the header nav calls it on
 * hover) so the click feels instant.
 */
const loaders = {
  login: () => import('./pages/LoginPage.jsx'),
  signup: () => import('./pages/SignupPage.jsx'),
  resetPassword: () => import('./pages/ResetPasswordPage.jsx'),
  resetConfirm: () => import('./pages/ResetConfirmPage.jsx'),
  verifyEmail: () => import('./pages/VerifyEmailPage.jsx'),
  pricing: () => import('./pages/PricingPage.jsx'),
  invite: () => import('./pages/InviteAcceptPage.jsx'),
  onboarding: () => import('./pages/OnboardingPage.jsx'),
  projects: () => import('./pages/ProjectsPage.jsx'),
  projectDetail: () => import('./pages/ProjectDetailPage.jsx'),
  teams: () => import('./pages/TeamsPage.jsx'),
  teamSchedule: () => import('./pages/TeamSchedulePage.jsx'),
  analytics: () => import('./pages/AnalyticsPage.jsx'),
  account: () => import('./pages/AccountPage.jsx'),
  settings: () => import('./pages/SettingsPage.jsx'),
  help: () => import('./pages/HelpPage.jsx'),
  changelog: () => import('./pages/ChangelogPage.jsx'),
  admin: () => import('./pages/AdminPage.jsx'),
  notFound: () => import('./pages/NotFoundPage.jsx'),
};

export const pages = Object.fromEntries(
  Object.entries(loaders).map(([name, load]) => [name, lazy(load)]),
);

const byPath = {
  '/projects': 'projects',
  '/teams': 'teams',
  '/analytics': 'analytics',
  '/account': 'account',
  '/settings': 'settings',
  '/help': 'help',
  '/changelog': 'changelog',
  '/admin': 'admin',
  '/login': 'login',
  '/signup': 'signup',
  '/pricing': 'pricing',
};

/** Start loading the page for a path. Safe to call repeatedly; unknown paths are ignored. */
export function prefetchRoute(path) {
  loaders[byPath[path]]?.().catch(() => {});
}
