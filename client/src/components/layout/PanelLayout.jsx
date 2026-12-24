// Frame shared by the coach and athlete dashboards (dark espresso theme):
// sidebar on desktop, top bar + bottom tabs (with a «بیشتر» sheet) on phones.
import { Suspense } from 'react';
import { Outlet, ScrollRestoration } from 'react-router-dom';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { Icon, Loader } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { PanelBottomNav } from './PanelBottomNav';
import { PanelSidebar } from './PanelSidebar';

export function PanelLayout({ items, subtitle, home }) {
  const { signOut } = useAuth();

  return (
    <div className="bg-ink min-h-screen bg-[radial-gradient(ellipse_at_80%_-10%,rgba(214,185,133,.09),transparent_50%)]">
      <div className="mx-auto flex min-h-screen max-w-[1360px] gap-6 p-0 md:p-3">
        <PanelSidebar items={items} subtitle={subtitle} home={home} />

        <div className="min-w-0 flex-1 overflow-x-clip px-4 pb-28 pt-4 md:px-2 md:pb-10">
          <div className="mb-5 flex items-center justify-between md:hidden">
            <BrandLogo to={home} className="text-ivory" markClassName="h-6 w-auto text-gold" />
            <button type="button" onClick={signOut} aria-label="خروج" className="text-mute">
              <Icon name="logout" />
            </button>
          </div>
          <Suspense fallback={<Loader />}>
            <Outlet />
          </Suspense>
        </div>

        <PanelBottomNav items={items} />
      </div>
      <ScrollRestoration />
    </div>
  );
}
