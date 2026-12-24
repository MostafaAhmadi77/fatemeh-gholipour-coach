// Split-screen frame used by the login and sign-up pages: brand art on one side
// (hidden on phones), the form card on the other.
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { BrandMark } from '@/components/brand/BrandMark';

export function AuthCard({ title, subtitle, children, footer, quote = 'Strong is beautiful.' }) {
  return (
    <div className="bg-ink grid min-h-screen lg:grid-cols-[1fr_minmax(440px,560px)]">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#2B1F18] via-[#1C1612] to-[#15100D] lg:block">
        <div className="animate-drift bg-rose/20 absolute -left-20 top-20 h-96 w-96 rounded-full blur-3xl" />
        <div className="bg-gold/15 absolute bottom-0 right-10 h-80 w-80 rounded-full blur-3xl" />
        <BrandMark
          className="text-gold/15 absolute left-1/2 top-1/2 h-auto w-2/3 -translate-x-1/2 -translate-y-1/2"
          strokeWidth={8}
        />
        <p
          dir="ltr"
          className="font-display text-gold/90 absolute bottom-14 left-14 text-5xl italic leading-tight"
        >
          {quote}
        </p>
      </div>

      <div className="flex flex-col justify-center px-5 py-10 sm:px-12">
        <div className="mx-auto w-full max-w-md">
          <BrandLogo className="text-ivory mb-10" markClassName="h-9 w-auto text-gold" persian />
          <h1 className="text-ivory text-3xl font-black">{title}</h1>
          {subtitle && <p className="text-mute mt-2 text-sm leading-7">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          {footer && <div className="text-mute mt-6 text-sm">{footer}</div>}
          <Link to="/" className="text-mute hover:text-gold mt-10 inline-block text-xs">
            ← بازگشت به سایت
          </Link>
        </div>
      </div>
    </div>
  );
}
