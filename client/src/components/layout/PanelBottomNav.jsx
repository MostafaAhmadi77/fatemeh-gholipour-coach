// Mobile bottom tab bar of the dashboards. Shows up to 4 items (those marked `mobile`, or the
// first 4); the rest open from a «بیشتر» sheet.
import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Icon } from '@/components/ui';
import { cn } from '@/utils/cn';

const MAX_TABS = 4;

function Tab({ item }) {
  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={({ isActive }) =>
        cn(
          'relative flex flex-1 flex-col items-center gap-0.5 py-2 text-[10.5px]',
          isActive ? 'text-sage' : 'text-mute',
        )
      }
    >
      <Icon name={item.icon} />
      {item.label}
      {item.badge ? (
        <span className="bg-emerald absolute right-[calc(50%-18px)] top-1 h-2 w-2 rounded-full" />
      ) : null}
    </NavLink>
  );
}

export function PanelBottomNav({ items }) {
  const [moreOpen, setMoreOpen] = useState(false);
  const { pathname } = useLocation();
  const marked = items.filter((i) => i.mobile);
  const tabs = (marked.length ? marked : items).slice(0, MAX_TABS);
  const rest = items.filter((i) => !tabs.includes(i));
  const restActive = rest.some((i) => pathname.startsWith(i.to));

  return (
    <>
      {moreOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={() => setMoreOpen(false)}
        >
          <div
            className="animate-rise border-line bg-surface absolute inset-x-3 bottom-20 rounded-[24px] border p-3"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="grid grid-cols-3 gap-2">
              {rest.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMoreOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'flex flex-col items-center gap-1.5 rounded-2xl p-3 text-center text-[11px]',
                      isActive ? 'bg-sage text-ink' : 'bg-surface-card text-soft',
                    )
                  }
                >
                  <Icon name={item.icon} />
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      )}
      <nav
        className="border-line bg-surface/95 fixed inset-x-0 bottom-0 z-50 flex border-t px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
        aria-label="منوی پنل موبایل"
      >
        {tabs.map((item) => (
          <Tab key={item.to} item={item} />
        ))}
        {rest.length > 0 && (
          <button
            type="button"
            onClick={() => setMoreOpen((open) => !open)}
            aria-expanded={moreOpen}
            className={cn(
              'flex flex-1 flex-col items-center gap-0.5 py-2 text-[10.5px]',
              moreOpen || restActive ? 'text-sage' : 'text-mute',
            )}
          >
            <Icon name="dots" />
            بیشتر
          </button>
        )}
      </nav>
    </>
  );
}
