// "FitZone" text logo used in the panel and on the login page.
import { cn } from '@/utils/cn';

export function FitZoneLogo({ className }) {
  return (
    <span className={cn('font-black', className)}>
      Fit<span className="text-lime">Zone</span>
    </span>
  );
}
