// The centered card + logo used by both login pages.
import { Link } from 'react-router-dom';
import { FitZoneLogo } from '@/components/layout/FitZoneLogo';

export function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen place-items-center bg-[radial-gradient(ellipse_at_70%_0%,rgba(198,240,34,.14),transparent_55%)] p-4">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-6 block text-center text-3xl">
          <FitZoneLogo />
        </Link>
        <div className="border-line/60 bg-surface-card shadow-deep rounded-[26px] border p-6">
          <h1 className="mb-1 text-center text-xl font-black">{title}</h1>
          {subtitle && <p className="text-mute mb-5 text-center text-sm">{subtitle}</p>}
          {children}
        </div>
        {footer && <div className="text-mute mt-4 text-center text-xs">{footer}</div>}
      </div>
    </div>
  );
}
