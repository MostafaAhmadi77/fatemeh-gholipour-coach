// Root component: providers + router + the floating "نصب اپ" button.
import { RouterProvider } from 'react-router-dom';
import { InstallAppButton } from '@/components/layout/InstallAppButton';
import { AppProviders } from './AppProviders';
import { router } from './router';

export default function App() {
  return (
    <AppProviders>
      <RouterProvider router={router} />
      <InstallAppButton />
    </AppProviders>
  );
}
