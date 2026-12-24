// Footer of the public website.
import { Link } from 'react-router-dom';
import { site } from '@/config/site';
import { SiteLogo } from './SiteLogo';

export function SiteFooter() {
  return (
    <footer className="border-line/60 border-t">
      <div className="text-mute mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <SiteLogo />
          <p className="mt-1">
            {site.title} · {site.city}
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <a href={site.phoneHref} dir="ltr">
            {site.phoneDisplay}
          </a>
          <span dir="ltr">{site.instagram}</span>
          <Link to="/login" className="text-lime">
            پنل {site.panelName}
          </Link>
          <Link to="/coach/login" className="text-mute hover:text-white">
            ورود مربی
          </Link>
        </div>
      </div>
    </footer>
  );
}
