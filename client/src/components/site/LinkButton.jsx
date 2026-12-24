// Pill-shaped link for the public site. variant: dark | gold | outline | light
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

const VARIANTS = {
  dark: 'bg-espresso text-ivory hover:bg-cocoa',
  gold: 'bg-gold text-espresso shadow-glow hover:bg-gold-dark',
  outline: 'text-espresso ring-1 ring-inset ring-espresso/20 hover:ring-espresso/60',
  light: 'text-ivory ring-1 ring-inset ring-ivory/30 hover:bg-ivory/10',
};

export function LinkButton({ to, variant = 'dark', size = 'md', className, children, ...props }) {
  return (
    <Link
      to={to}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-bold transition duration-200 active:scale-[.98]',
        size === 'lg'
          ? 'h-14 px-8 text-[15px]'
          : size === 'sm'
            ? 'h-9 px-4 text-xs'
            : 'h-12 px-6 text-sm',
        VARIANTS[variant],
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
