// Horizontal logo lockup: FG mark + "FATEMEH / GHOLIPOUR" (as in the official logo),
// optionally with the Persian name. Colors follow the parent's text color.
import { Link } from 'react-router-dom';
import { site } from '@/config/site';
import { cn } from '@/utils/cn';
import { BrandMark } from './BrandMark';

export function BrandLogo({ to = '/', persian = false, className, markClassName = 'h-7 w-auto' }) {
  return (
    <Link
      to={to}
      dir="ltr"
      aria-label={site.coachName}
      className={cn('inline-flex items-center gap-3', className)}
    >
      <BrandMark className={markClassName} />
      <span className="flex flex-col leading-none">
        <span className="text-[9px] tracking-[0.55em] opacity-70">FATEMEH</span>
        <span className="mt-1 text-[15px] font-medium tracking-[0.22em]">GHOLIPOUR</span>
        {persian && (
          <span dir="rtl" className="mt-1.5 text-[11px] tracking-normal opacity-70">
            {site.coachName}
          </span>
        )}
      </span>
    </Link>
  );
}
