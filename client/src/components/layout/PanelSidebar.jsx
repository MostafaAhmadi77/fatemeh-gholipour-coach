// Desktop sidebar of the panel: logo, menu with optional badges, logout.
import { NavLink } from 'react-router-dom';
import { Badge, Icon } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/utils/cn';
import { toPersianDigits } from '@/utils/digits';
import { FitZoneLogo } from './FitZoneLogo';

export function PanelSidebar({ items, subtitle }) {
  const { signOut } = useAuth();

  return (
    <aside className="border-line/60 bg-surface-card sticky top-3 hidden h-[calc(100vh-24px)] w-60 shrink-0 flex-col rounded-[22px] border p-4 md:flex">
      <div className="px-2 pb-6 pt-2">
        <FitZoneLogo className="text-2xl" />
        <p className="text-mute mt-1 text-xs">{subtitle}</p>
      </div>
      <nav className="flex flex-col gap-1" aria-label="منوی پنل">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition',
                isActive ? 'bg-lime text-ink font-bold' : 'text-soft hover:bg-surface-raised',
              )
            }
          >
            <Icon name={item.icon} />
            <span className="flex-1">{item.label}</span>
            {item.badge ? (
              <Badge className="bg-lime text-ink">{toPersianDigits(item.badge)}</Badge>
            ) : null}
          </NavLink>
        ))}
      </nav>
      <span className="flex-1" />
      <button
        type="button"
        onClick={signOut}
        className="text-mute flex items-center gap-3 rounded-2xl px-4 py-3 text-sm hover:text-white"
      >
        <Icon name="logout" /> خروج
      </button>
    </aside>
  );
}
