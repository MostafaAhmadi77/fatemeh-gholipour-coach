// Dropdown menu shown under the header on small screens.
import { SiteNavLinks } from './SiteNavLinks';

export function MobileMenu({ onClose }) {
  return (
    <nav className="border-line/60 flex flex-col gap-1 border-t p-3 md:hidden">
      <SiteNavLinks
        onNavigate={onClose}
        linkClassName="rounded-xl px-3 py-2.5"
        activeClassName="bg-lime/10 text-lime"
        idleClassName="text-soft"
      />
    </nav>
  );
}
