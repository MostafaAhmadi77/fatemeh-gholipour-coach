// Frame of every public page: light ivory theme, header + page content (<Outlet />) + footer.
import { Suspense } from 'react';
import { Outlet, ScrollRestoration } from 'react-router-dom';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

function PageFallback() {
  return (
    <div className="grid min-h-[50vh] place-items-center">
      <span className="border-sand border-t-gold-deep h-6 w-6 animate-spin rounded-full border-2" />
    </div>
  );
}

export function SiteLayout() {
  return (
    <div className="bg-ivory text-espresso flex min-h-screen flex-col overflow-x-clip">
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <SiteFooter />
      <ScrollRestoration />
    </div>
  );
}
