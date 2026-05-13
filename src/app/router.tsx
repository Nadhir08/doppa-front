import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import AppLayout from './layouts/AppLayout';

// Public routes
import LandingPage from './layouts/routes/LandingPage';
import LoginPage from './layouts/routes/LoginPage';
import RegisterPage from './layouts/routes/RegisterPage';
import OnboardingWizard from './layouts/routes/OnboardingWizard';
import ForgotPasswordPage from './layouts/routes/ForgotPasswordPage';
import GymListingPage from './layouts/routes/GymListingPage';
import GymProfilePage from './layouts/routes/GymProfilePage';

// Authenticated routes
import DashboardPage from './layouts/routes/DashboardPage';
import ProfilePage from './layouts/routes/ProfilePage';
import EditProfilePage from './layouts/routes/ProfilePage'; // Placeholder - would be separate in real app
import CheckinPage from './layouts/routes/CheckinPage';
import CheckinHistoryPage from './layouts/routes/CheckinPage'; // Placeholder
import ClassesPage from './layouts/routes/ClassesPage';
import ClassDetailPage from './layouts/routes/ClassesPage'; // Placeholder
import PerformanceHubPage from './layouts/routes/PerformanceHubPage';
import PersonalRecordsPage from './layouts/routes/PerformanceHubPage'; // Placeholder
import LogWorkoutPage from './layouts/routes/PerformanceHubPage'; // Placeholder
import WorkoutHistoryPage from './layouts/routes/PerformanceHubPage'; // Placeholder
import StatsPage from './layouts/routes/StatsPage';
import NutritionPage from './layouts/routes/NutritionPage';
import DiscoveryPage from './layouts/routes/DiscoveryPage';
import ActivityDetailPage from './layouts/routes/DiscoveryPage'; // Placeholder
import MembershipPage from './layouts/routes/MembershipPage';
import CoachPage from './layouts/routes/CoachPage';
import NotificationsPage from './layouts/routes/NotificationsPage';
import SettingsPage from './layouts/routes/SettingsPage';

const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/register/onboarding', element: <OnboardingWizard /> },
      { path: '/forgot-password', element: <ForgotPasswordPage /> },
      { path: '/gyms', element: <GymListingPage /> },
      { path: '/gyms/:id', element: <GymProfilePage /> },
    ]
  },
  {
    element: <AppLayout />,
    children: [
      { path: '/dashboard', element: <DashboardPage /> },
      { path: '/profile', element: <ProfilePage /> },
      { path: '/profile/edit', element: <EditProfilePage /> },
      { path: '/checkin', element: <CheckinPage /> },
      { path: '/checkin/history', element: <CheckinHistoryPage /> },
      { path: '/classes', element: <ClassesPage /> },
      { path: '/classes/:id', element: <ClassDetailPage /> },
      { path: '/performance', element: <PerformanceHubPage /> },
      { path: '/performance/pr', element: <PersonalRecordsPage /> },
      { path: '/performance/log', element: <LogWorkoutPage /> },
      { path: '/performance/history', element: <WorkoutHistoryPage /> },
      { path: '/stats', element: <StatsPage /> },
      { path: '/nutrition', element: <NutritionPage /> },
      { path: '/discovery', element: <DiscoveryPage /> },
      { path: '/discovery/:id', element: <ActivityDetailPage /> },
      { path: '/membership', element: <MembershipPage /> },
      { path: '/coach', element: <CoachPage /> },
      { path: '/notifications', element: <NotificationsPage /> },
      { path: '/settings', element: <SettingsPage /> },
    ]
  }
]);

export default function AppRouter() {
  return (
    <RouterProvider router={router} />
  );
}

export { router };