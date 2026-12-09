import { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import useApplyUserSettings from './hooks/useApplyUserSettings.js';

// Layout
import AppShell from './components/layout/AppShell.jsx';
import PublicLayout from './components/layout/PublicLayout.jsx';
import PageTransition from './components/layout/PageTransition.jsx';
import PageSkeleton from './components/layout/PageSkeleton.jsx';
import ProtectedRoute from './components/auth/ProtectedRoute.jsx';
import AdminRoute from './components/auth/AdminRoute.jsx';

// Pages: the landing page and dashboard are in the main bundle, the rest load on demand.
import LandingPage from './pages/LandingPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import { pages } from './routes.js';

const {
  login: LoginPage,
  signup: SignupPage,
  resetPassword: ResetPasswordPage,
  resetConfirm: ResetConfirmPage,
  verifyEmail: VerifyEmailPage,
  pricing: PricingPage,
  invite: InviteAcceptPage,
  onboarding: OnboardingPage,
  projects: ProjectsPage,
  projectDetail: ProjectDetailPage,
  teams: TeamsPage,
  teamSchedule: TeamSchedulePage,
  analytics: AnalyticsPage,
  account: AccountPage,
  settings: SettingsPage,
  help: HelpPage,
  changelog: ChangelogPage,
  admin: AdminPage,
  notFound: NotFoundPage,
} = pages;

export default function App() {
  useApplyUserSettings();

  return (
    <Suspense fallback={<PageSkeleton />}>
      <Routes>
        {/* Public routes */}
        <Route element={<PublicLayout />}>
          <Route
            path="/"
            element={
              <PageTransition>
                <LandingPage />
              </PageTransition>
            }
          />
          <Route
            path="/login"
            element={
              <PageTransition>
                <LoginPage />
              </PageTransition>
            }
          />
          <Route
            path="/signup"
            element={
              <PageTransition>
                <SignupPage />
              </PageTransition>
            }
          />
          <Route
            path="/reset-password"
            element={
              <PageTransition>
                <ResetPasswordPage />
              </PageTransition>
            }
          />
          <Route
            path="/reset-password/:token"
            element={
              <PageTransition>
                <ResetConfirmPage />
              </PageTransition>
            }
          />
          <Route
            path="/verify-email/:token"
            element={
              <PageTransition>
                <VerifyEmailPage />
              </PageTransition>
            }
          />
          <Route
            path="/pricing"
            element={
              <PageTransition>
                <PricingPage />
              </PageTransition>
            }
          />
          <Route
            path="/invite/:token"
            element={
              <PageTransition>
                <InviteAcceptPage />
              </PageTransition>
            }
          />
        </Route>

        {/* Onboarding (auth required, minimal layout) */}
        <Route
          path="/onboarding"
          element={
            <ProtectedRoute>
              <PageTransition>
                <OnboardingPage />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        {/* Authenticated routes */}
        <Route
          element={
            <ProtectedRoute>
              <AppShell />
            </ProtectedRoute>
          }
        >
          <Route
            path="/dashboard"
            element={
              <PageTransition>
                <DashboardPage />
              </PageTransition>
            }
          />
          <Route
            path="/projects"
            element={
              <PageTransition>
                <ProjectsPage />
              </PageTransition>
            }
          />
          <Route
            path="/projects/:id"
            element={
              <PageTransition>
                <ProjectDetailPage />
              </PageTransition>
            }
          />
          <Route
            path="/teams"
            element={
              <PageTransition>
                <TeamsPage />
              </PageTransition>
            }
          />
          <Route
            path="/teams/:id/schedule"
            element={
              <PageTransition>
                <TeamSchedulePage />
              </PageTransition>
            }
          />
          <Route
            path="/analytics"
            element={
              <PageTransition>
                <AnalyticsPage />
              </PageTransition>
            }
          />
          <Route
            path="/account"
            element={
              <PageTransition>
                <AccountPage />
              </PageTransition>
            }
          />
          <Route
            path="/settings"
            element={
              <PageTransition>
                <SettingsPage />
              </PageTransition>
            }
          />
          <Route
            path="/help"
            element={
              <PageTransition>
                <HelpPage />
              </PageTransition>
            }
          />
          <Route
            path="/changelog"
            element={
              <PageTransition>
                <ChangelogPage />
              </PageTransition>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <PageTransition>
                  <AdminPage />
                </PageTransition>
              </AdminRoute>
            }
          />
        </Route>

        {/* 404 */}
        <Route path="*" element={<PublicLayout />}>
          <Route
            path="*"
            element={
              <PageTransition>
                <NotFoundPage />
              </PageTransition>
            }
          />
        </Route>
      </Routes>
    </Suspense>
  );
}
