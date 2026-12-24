// Full-width menu that opens under the header on phones and tablets.
import { Link } from 'react-router-dom';
import { SiteNavLinks } from './SiteNavLinks';

export function MobileMenu({ panel }) {
  return (
    <nav
      className="animate-rise border-line bg-ink border-t px-5 pb-6 pt-3 lg:hidden"
      aria-label="منوی موبایل"
    >
      <div className="flex flex-col">
        <SiteNavLinks
          linkClassName="border-b border-line py-3.5 text-[15px]"
          activeClassName="font-bold text-white"
          idleClassName="text-soft"
        />
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2">
        <Link
          to={panel.to}
          className="ring-line grid h-12 place-items-center rounded-full text-sm ring-1"
        >
          {panel.label}
        </Link>
        <Link
          to="/booking"
          className="bg-surface-card grid h-12 place-items-center rounded-full text-sm font-bold text-white"
        >
          رزرو وقت
        </Link>
      </div>
    </nav>
  );
}
