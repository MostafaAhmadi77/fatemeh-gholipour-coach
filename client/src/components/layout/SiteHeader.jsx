// Sticky header of the public website: logo, menu, "ورود به پنل" and the mobile menu toggle.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@/components/ui';
import { MobileMenu } from './MobileMenu';
import { SiteLogo } from './SiteLogo';
import { SiteNavLinks } from './SiteNavLinks';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-line/60 bg-ink/90 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
        <SiteLogo />
        <nav className="hidden flex-1 gap-6 md:flex" aria-label="منوی اصلی">
          <SiteNavLinks
            linkClassName="text-sm transition hover:text-lime"
            activeClassName="font-bold text-lime"
            idleClassName="text-soft"
          />
        </nav>
        <span className="flex-1 md:hidden" />
        <Link to="/login" className="bg-lime text-ink rounded-full px-5 py-2.5 text-sm font-bold">
          ورود به پنل
        </Link>
        <button
          type="button"
          className="md:hidden"
          aria-label="منو"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name="menu" />
        </button>
      </div>
      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
    </header>
  );
}
