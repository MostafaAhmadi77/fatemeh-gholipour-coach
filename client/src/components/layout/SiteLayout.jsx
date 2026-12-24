// Frame of every public page: header + page content (<Outlet />) + footer.
import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Loader } from '@/components/ui';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

export function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
