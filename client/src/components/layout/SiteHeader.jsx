// Sticky header of the public website: logo, menu, login + booking buttons, mobile menu toggle.
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { Icon } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { MobileMenu } from './MobileMenu';
import { SiteNavLinks } from './SiteNavLinks';

/** Where the "my panel" button goes for the current visitor. */
export function usePanelLink() {
  const { session } = useAuth();
  if (session?.role === 'coach') return { to: '/coach', label: 'داشبورد مربی' };
  if (session?.role === 'athlete') return { to: '/athlete', label: 'پنل من' };
  return { to: '/login', label: 'ورود شاگردان' };
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const panel = usePanelLink();

  useEffect(() => setMenuOpen(false), [pathname]); // close the menu after navigating

  return (
    <header className="border-sand/60 bg-ivory/85 sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="container-site flex h-[72px] items-center gap-6">
        <BrandLogo className="text-espresso" />
        <nav className="hidden flex-1 justify-center gap-1 lg:flex" aria-label="منوی اصلی">
          <SiteNavLinks
            linkClassName="relative rounded-full px-3.5 py-2 text-[13.5px] transition"
            activeClassName="bg-cream font-bold text-espresso"
            idleClassName="text-cocoa hover:text-espresso"
          />
        </nav>
        <span className="flex-1 lg:hidden" />
        <Link
          to={panel.to}
          className="text-cocoa hover:text-espresso hidden text-[13px] transition sm:inline"
        >
          {panel.label}
        </Link>
        <Link
          to="/booking"
          className="bg-espresso text-ivory hover:bg-cocoa hidden h-10 items-center rounded-full px-5 text-[13px] font-bold transition sm:inline-flex"
        >
          رزرو وقت
        </Link>
        <button
          type="button"
          className="ring-sand grid h-10 w-10 place-items-center rounded-full ring-1 lg:hidden"
          aria-label="منو"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? 'x' : 'menu'} />
        </button>
      </div>
      {menuOpen && <MobileMenu panel={panel} />}
    </header>
  );
}
