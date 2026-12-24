// Frame shared by the coach and athlete panels: sidebar (desktop), top bar + bottom tabs (mobile).
import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Icon, Loader } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { FitZoneLogo } from './FitZoneLogo';
import { PanelBottomNav } from './PanelBottomNav';
import { PanelSidebar } from './PanelSidebar';

export function PanelLayout({ items, subtitle }) {
  const { signOut } = useAuth();

  return (
    <div className="mx-auto flex min-h-screen max-w-[1320px] gap-6 p-0 md:p-3">
      <PanelSidebar items={items} subtitle={subtitle} />

      <div className="min-w-0 flex-1 px-4 pb-28 pt-4 md:px-2 md:pb-8">
        <div className="mb-4 flex items-center justify-between md:hidden">
          <FitZoneLogo className="text-xl" />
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
  );
}
