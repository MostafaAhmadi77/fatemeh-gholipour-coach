// Footer of the public website (dark espresso band): brand, menu, contact, panel logins.
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { Icon } from '@/components/ui';
import { site } from '@/config/site';
import { SiteNavLinks } from './SiteNavLinks';

export function SiteFooter() {
  return (
    <footer className="bg-ink text-soft">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <BrandLogo persian className="text-ivory" markClassName="h-9 w-auto text-gold" />
          <p className="text-mute mt-5 max-w-sm text-sm leading-7">
            {site.title} · {site.city}. برنامه‌های اختصاصی، دوره‌ها، آنالیز بدن و همراهی آنلاین.
          </p>
          <p dir="ltr" className="font-display text-gold mt-4 text-right text-xl italic">
            Strong is beautiful.
          </p>
        </div>
        <nav className="flex flex-col gap-2.5 text-sm" aria-label="منوی پایین صفحه">
          <b className="text-ivory mb-1">صفحه‌ها</b>
          <SiteNavLinks linkClassName="transition hover:text-gold" activeClassName="text-gold" />
        </nav>
        <div className="flex flex-col gap-3 text-sm">
          <b className="text-ivory mb-1">تماس و پنل</b>
          <a href={site.phoneHref} className="hover:text-gold flex items-center gap-2">
            <Icon name="phone" className="text-gold h-4 w-4" />
            <span dir="ltr">{site.phoneDisplay}</span>
          </a>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-gold flex items-center gap-2"
          >
            <Icon name="camera" className="text-gold h-4 w-4" />
            <span dir="ltr">{site.instagram}</span>
          </a>
          <span className="flex items-center gap-2">
            <Icon name="pin" className="text-gold h-4 w-4" /> {site.address}
          </span>
          <span className="flex items-center gap-2">
            <Icon name="clock" className="text-gold h-4 w-4" /> {site.hours}
          </span>
          <div className="mt-2 flex gap-4">
            <Link to="/login" className="text-gold">
              ورود شاگردان
            </Link>
            <Link to="/coach/login" className="text-mute hover:text-ivory">
              ورود مربی
            </Link>
          </div>
        </div>
      </div>
      <div className="border-line/60 text-mute border-t py-5 text-center text-xs">
        © {new Date().getFullYear()} Fatemeh Gholipour · تمامی حقوق محفوظ است.
      </div>
    </footer>
  );
}
