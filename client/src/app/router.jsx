// The route table. Every page is lazy-loaded (its own JS file) so the first load stays small.
// Public site: SiteLayout · Athlete dashboard: /athlete/* · Coach dashboard: /coach/* (role-protected).
import { Suspense, lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import RouteError from './RouteError';
import { Loader } from '@/components/ui';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { ModuleGate } from '@/features/athlete/ModuleGate';

// Public pages
const HomePage = lazy(() => import('@/pages/home/HomePage'));
const AboutPage = lazy(() => import('@/pages/about/AboutPage'));
const TestimonialsPage = lazy(() => import('@/pages/testimonials/TestimonialsPage'));
const CoursesPage = lazy(() => import('@/pages/courses/CoursesPage'));
const CourseDetailPage = lazy(() => import('@/pages/course-detail/CourseDetailPage'));
const ProgramsPage = lazy(() => import('@/pages/programs/ProgramsPage'));
const ProgramDetailPage = lazy(() => import('@/pages/program-detail/ProgramDetailPage'));
const AssessmentsPage = lazy(() => import('@/pages/assessments/AssessmentsPage'));
const BookingPage = lazy(() => import('@/pages/booking/BookingPage'));
const NotFoundPage = lazy(() => import('@/pages/not-found/NotFoundPage'));

// Auth pages
const LoginPage = lazy(() => import('@/pages/login/LoginPage'));
const SignupPage = lazy(() => import('@/pages/signup/SignupPage'));

// Athlete dashboard (each module page is shown only if the athlete's program includes it)
const AthleteLayout = lazy(() => import('@/pages/athlete/AthleteLayout'));
const TodayPage = lazy(() => import('@/pages/athlete/today/TodayPage'));
const AthleteProgramPage = lazy(() => import('@/pages/athlete/program/AthleteProgramPage'));
const NutritionPage = lazy(() => import('@/pages/athlete/nutrition/NutritionPage'));
const ViewerPage = lazy(() => import('@/pages/athlete/viewer/ViewerPage'));
const FormCheckPage = lazy(() => import('@/pages/athlete/form-check/FormCheckPage'));
const ProgressPage = lazy(() => import('@/pages/athlete/progress/ProgressPage'));
const MyBookingsPage = lazy(() => import('@/pages/athlete/bookings/MyBookingsPage'));
const AthleteChatPage = lazy(() => import('@/pages/athlete/chat/AthleteChatPage'));
const MedicalTestsPage = lazy(() => import('@/pages/athlete/medical/MedicalTestsPage'));

// Coach dashboard
const CoachLayout = lazy(() => import('@/pages/coach/CoachLayout'));
const DashboardPage = lazy(() => import('@/pages/coach/dashboard/DashboardPage'));
const AthletesPage = lazy(() => import('@/pages/coach/athletes/AthletesPage'));
const AthleteDetailPage = lazy(() => import('@/pages/coach/athlete-detail/AthleteDetailPage'));
const CoachChatPage = lazy(() => import('@/pages/coach/chat/CoachChatPage'));
const CoachBookingsPage = lazy(() => import('@/pages/coach/bookings/CoachBookingsPage'));
const CoachProgramPage = lazy(() => import('@/pages/coach/program/CoachProgramPage'));
const CoachNutritionPage = lazy(() => import('@/pages/coach/nutrition/CoachNutritionPage'));
const StudioPage = lazy(() => import('@/pages/coach/studio/StudioPage'));
const LibraryPage = lazy(() => import('@/pages/coach/library/LibraryPage'));
const SchedulePage = lazy(() => import('@/pages/coach/schedule/SchedulePage'));
const ContentPage = lazy(() => import('@/pages/coach/content/ContentPage'));
const AssistantPage = lazy(() => import('@/pages/coach/assistant/AssistantPage'));
const AssistantPrintPage = lazy(() => import('@/pages/coach/assistant-print/AssistantPrintPage'));
const AthletePrintPage = lazy(() => import('@/pages/coach/athlete-print/AthletePrintPage'));
const AssistantLearnedPage = lazy(
  () => import('@/pages/coach/assistant-learned/AssistantLearnedPage'),
);

const withSuspense = (element) => <Suspense fallback={<Loader />}>{element}</Suspense>;
const gated = (module, element) => <ModuleGate module={module}>{element}</ModuleGate>;

export const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    errorElement: <RouteError />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/about', element: <AboutPage /> }, // معرفی مربی
      { path: '/testimonials', element: <TestimonialsPage /> }, // رضایت مشتری‌ها
      { path: '/courses', element: <CoursesPage /> }, // دوره‌ها
      { path: '/courses/:courseId', element: <CourseDetailPage /> },
      { path: '/programs', element: <ProgramsPage /> }, // نوع برنامه‌ها
      { path: '/programs/:programId', element: <ProgramDetailPage /> },
      { path: '/assessments', element: <AssessmentsPage /> }, // آنالیز و معاینات
      { path: '/booking', element: <BookingPage /> }, // نوبت‌دهی
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  { path: '/login', element: withSuspense(<LoginPage />), errorElement: <RouteError /> },
  { path: '/signup', element: withSuspense(<SignupPage />), errorElement: <RouteError /> },
  { path: '/coach/login', element: <Navigate to="/login?role=coach" replace /> }, // old link
  // Printable program pages (no dashboard frame; «دانلود PDF» + print)
  {
    path: '/coach/assistant/:id/print',
    errorElement: <RouteError />,
    element: withSuspense(
      <ProtectedRoute role="coach">
        <AssistantPrintPage />
      </ProtectedRoute>,
    ),
  },
  {
    path: '/coach/athletes/:id/print',
    errorElement: <RouteError />,
    element: withSuspense(
      <ProtectedRoute role="coach">
        <AthletePrintPage />
      </ProtectedRoute>,
    ),
  },
  {
    path: '/athlete',
    errorElement: <RouteError />,
    element: withSuspense(
      <ProtectedRoute role="athlete">
        <AthleteLayout />
      </ProtectedRoute>,
    ),
    children: [
      { index: true, element: <TodayPage /> },
      { path: 'program', element: gated('workout', <AthleteProgramPage />) },
      { path: 'nutrition', element: gated('nutrition', <NutritionPage />) },
      { path: 'viewer', element: gated('viewer', <ViewerPage />) },
      { path: 'form-check', element: gated('formCheck', <FormCheckPage />) },
      { path: 'progress', element: gated('progress', <ProgressPage />) },
      { path: 'bookings', element: gated('bookings', <MyBookingsPage />) },
      { path: 'chat', element: <AthleteChatPage /> },
      { path: 'medical', element: <MedicalTestsPage /> }, // آزمایش‌های پزشکی
    ],
  },
  {
    path: '/coach',
    errorElement: <RouteError />,
    element: withSuspense(
      <ProtectedRoute role="coach">
        <CoachLayout />
      </ProtectedRoute>,
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'athletes', element: <AthletesPage /> },
      { path: 'athletes/:id', element: <AthleteDetailPage /> },
      { path: 'chat/:athleteId?', element: <CoachChatPage /> },
      { path: 'bookings', element: <CoachBookingsPage /> },
      { path: 'program/:athleteId?', element: <CoachProgramPage /> },
      { path: 'nutrition/:athleteId?', element: <CoachNutritionPage /> },
      { path: 'studio', element: <StudioPage /> },
      { path: 'library', element: <LibraryPage /> },
      { path: 'schedule', element: <SchedulePage /> },
      { path: 'content', element: <ContentPage /> },
      { path: 'assistant', element: <AssistantPage /> }, // دستیار هوش مصنوعی
      { path: 'assistant/learned', element: <AssistantLearnedPage /> },
    ],
  },
]);
