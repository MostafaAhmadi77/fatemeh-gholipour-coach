// Mobile bottom tab bar of the panel.
import { NavLink } from 'react-router-dom';
import { Icon } from '@/components/ui';
import { cn } from '@/utils/cn';

export function PanelBottomNav({ items }) {
  return (
    <nav
      className="border-line bg-surface/95 fixed inset-x-0 bottom-0 z-40 flex border-t px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      aria-label="منوی پنل موبایل"
    >
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            cn(
              'relative flex flex-1 flex-col items-center gap-0.5 py-2 text-[10.5px]',
              isActive ? 'text-lime' : 'text-mute',
            )
          }
        >
          <Icon name={item.icon} />
          {item.label}
          {item.badge ? (
            <span className="bg-lime absolute right-[calc(50%-18px)] top-1 h-2 w-2 rounded-full" />
          ) : null}
        </NavLink>
      ))}
    </nav>
  );
}
