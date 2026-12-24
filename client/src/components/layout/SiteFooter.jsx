// Footer of the public website (darkest teal band): brand, menu, contact, panel logins.
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { Icon } from '@/components/ui';
import { site } from '@/config/site';
import { SiteNavLinks } from './SiteNavLinks';

export function SiteFooter() {
  return (
    <footer className="bg-ink-deep text-soft border-line border-t">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <BrandLogo persian className="text-white" markClassName="h-9 w-auto text-sage" />
          <p className="text-mute mt-5 max-w-sm text-sm leading-7">
            {site.title} · {site.city}. برنامه‌های اختصاصی، دوره‌ها، آنالیز بدن و همراهی آنلاین.
          </p>
          <p dir="ltr" className="font-display text-sage mt-4 text-right text-xl italic">
            Strong is beautiful.
          </p>
        </div>
        <nav className="flex flex-col gap-2.5 text-sm" aria-label="منوی پایین صفحه">
          <b className="mb-1 text-white">صفحه‌ها</b>
          <SiteNavLinks linkClassName="transition hover:text-sage" activeClassName="text-sage" />
        </nav>
        <div className="flex flex-col gap-3 text-sm">
          <b className="mb-1 text-white">تماس و پنل</b>
          <a href={site.phoneHref} className="hover:text-sage flex items-center gap-2">
            <Icon name="phone" className="text-sage h-4 w-4" />
            <span dir="ltr">{site.phoneDisplay}</span>
          </a>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-sage flex items-center gap-2"
          >
            <Icon name="camera" className="text-sage h-4 w-4" />
            <span dir="ltr">{site.instagram}</span>
          </a>
          <span className="flex items-center gap-2">
            <Icon name="pin" className="text-sage h-4 w-4" /> {site.address}
          </span>
          <span className="flex items-center gap-2">
            <Icon name="clock" className="text-sage h-4 w-4" /> {site.hours}
          </span>
          <div className="mt-2 flex gap-4">
            <Link to="/login" className="text-sage">
              ورود شاگردان
            </Link>
            <Link to="/coach/login" className="text-mute hover:text-white">
              ورود مربی
            </Link>
          </div>
        </div>
      </div>
      <div className="border-line text-mute border-t py-5 text-center text-xs">
        © {new Date().getFullYear()} Fatemeh Gholipour · تمامی حقوق محفوظ است.
      </div>
    </footer>
  );
}
