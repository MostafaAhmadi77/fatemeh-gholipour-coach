// Full-width menu that opens under the header on phones and tablets.
import { Link } from 'react-router-dom';
import { SiteNavLinks } from './SiteNavLinks';

export function MobileMenu({ panel }) {
  return (
    <nav
      className="animate-rise border-sand/60 bg-ivory border-t px-5 pb-6 pt-3 lg:hidden"
      aria-label="منوی موبایل"
    >
      <div className="flex flex-col">
        <SiteNavLinks
          linkClassName="border-b border-sand/50 py-3.5 text-[15px]"
          activeClassName="font-bold text-espresso"
          idleClassName="text-cocoa"
        />
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2">
        <Link
          to={panel.to}
          className="ring-sand grid h-12 place-items-center rounded-full text-sm ring-1"
        >
          {panel.label}
        </Link>
        <Link
          to="/booking"
          className="bg-espresso text-ivory grid h-12 place-items-center rounded-full text-sm font-bold"
        >
          رزرو وقت
        </Link>
      </div>
    </nav>
  );
}
