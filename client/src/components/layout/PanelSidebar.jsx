// Desktop sidebar of the dashboards: logo, menu with optional badges, site link, logout.
import { Link, NavLink } from 'react-router-dom';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { Badge, Icon } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/utils/cn';
import { toPersianDigits } from '@/utils/digits';

export function PanelSidebar({ items, subtitle, home }) {
  const { signOut } = useAuth();

  return (
    <aside className="border-line/60 bg-surface/80 sticky top-3 hidden h-[calc(100vh-24px)] w-64 shrink-0 flex-col rounded-[26px] border p-4 backdrop-blur md:flex">
      <div className="px-2 pb-6 pt-2">
        <BrandLogo to={home} className="text-ivory" markClassName="h-7 w-auto text-gold" />
        <p className="text-mute mt-3 text-xs">{subtitle}</p>
      </div>
      <nav
        className="-mx-1 flex flex-1 flex-col gap-0.5 overflow-y-auto px-1"
        aria-label="منوی پنل"
      >
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm transition',
                isActive
                  ? 'bg-gold text-ink shadow-glow font-bold'
                  : 'text-soft hover:bg-surface-raised',
              )
            }
          >
            <Icon name={item.icon} />
            <span className="flex-1">{item.label}</span>
            {item.badge ? <Badge tone="rose">{toPersianDigits(item.badge)}</Badge> : null}
          </NavLink>
        ))}
      </nav>
      <div className="border-line/60 mt-3 border-t pt-3">
        <Link
          to="/"
          className="text-mute hover:text-ivory flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm"
        >
          <Icon name="home" /> مشاهده سایت
        </Link>
        <button
          type="button"
          onClick={signOut}
          className="text-mute hover:text-ivory flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-sm"
        >
          <Icon name="logout" /> خروج
        </button>
      </div>
    </aside>
  );
}
