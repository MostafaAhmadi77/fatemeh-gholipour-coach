// The route table. Every page is lazy-loaded (its own JS file) so the first load stays small.
// Public site: SiteLayout · Athlete panel: /athlete/* · Coach panel: /coach/* (role-protected).
import { Suspense, lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Loader } from '@/components/ui';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { SiteLayout } from '@/components/layout/SiteLayout';

// Public pages
const HomePage = lazy(() => import('@/pages/home/HomePage'));
const AboutPage = lazy(() => import('@/pages/about/AboutPage'));
const ServicesPage = lazy(() => import('@/pages/services/ServicesPage'));
const PlansPage = lazy(() => import('@/pages/plans/PlansPage'));
const ResultsPage = lazy(() => import('@/pages/results/ResultsPage'));
const ContactPage = lazy(() => import('@/pages/contact/ContactPage'));
const AthleteLoginPage = lazy(() => import('@/pages/login/AthleteLoginPage'));
const CoachLoginPage = lazy(() => import('@/pages/coach-login/CoachLoginPage'));
const NotFoundPage = lazy(() => import('@/pages/not-found/NotFoundPage'));

// Athlete (student) panel
const AthleteLayout = lazy(() => import('@/pages/athlete/AthleteLayout'));
const TodayPage = lazy(() => import('@/pages/athlete/today/TodayPage'));
const AthleteProgramPage = lazy(() => import('@/pages/athlete/program/AthleteProgramPage'));
const ProgressPage = lazy(() => import('@/pages/athlete/progress/ProgressPage'));
const ViewerPage = lazy(() => import('@/pages/athlete/viewer/ViewerPage'));
const FormCheckPage = lazy(() => import('@/pages/athlete/form-check/FormCheckPage'));
const AthleteChatPage = lazy(() => import('@/pages/athlete/chat/AthleteChatPage'));

// Coach panel
const CoachLayout = lazy(() => import('@/pages/coach/CoachLayout'));
const DashboardPage = lazy(() => import('@/pages/coach/dashboard/DashboardPage'));
const AthletesPage = lazy(() => import('@/pages/coach/athletes/AthletesPage'));
const AthleteDetailPage = lazy(() => import('@/pages/coach/athlete-detail/AthleteDetailPage'));
const CoachProgramPage = lazy(() => import('@/pages/coach/program/CoachProgramPage'));
const LibraryPage = lazy(() => import('@/pages/coach/library/LibraryPage'));
const StudioPage = lazy(() => import('@/pages/coach/studio/StudioPage'));
const CoachChatPage = lazy(() => import('@/pages/coach/chat/CoachChatPage'));

const withSuspense = (element) => <Suspense fallback={<Loader />}>{element}</Suspense>;

export const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/services', element: <ServicesPage /> },
      { path: '/plans', element: <PlansPage /> },
      { path: '/results', element: <ResultsPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  { path: '/login', element: withSuspense(<AthleteLoginPage />) }, // athlete login & sign-up
  { path: '/coach/login', element: withSuspense(<CoachLoginPage />) }, // coach's own login
  {
    path: '/athlete',
    element: withSuspense(
      <ProtectedRoute role="athlete">
        <AthleteLayout />
      </ProtectedRoute>,
    ),
    children: [
      { index: true, element: <TodayPage /> },
      { path: 'program', element: <AthleteProgramPage /> },
      { path: 'progress', element: <ProgressPage /> },
      { path: 'viewer', element: <ViewerPage /> },
      { path: 'form-check', element: <FormCheckPage /> },
      { path: 'chat', element: <AthleteChatPage /> },
    ],
  },
  {
    path: '/coach',
    element: withSuspense(
      <ProtectedRoute role="coach">
        <CoachLayout />
      </ProtectedRoute>,
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'athletes', element: <AthletesPage /> },
      { path: 'athletes/:id', element: <AthleteDetailPage /> },
      { path: 'program/:athleteId?', element: <CoachProgramPage /> },
      { path: 'library', element: <LibraryPage /> },
      { path: 'studio', element: <StudioPage /> },
      { path: 'chat/:athleteId?', element: <CoachChatPage /> },
    ],
  },
]);
