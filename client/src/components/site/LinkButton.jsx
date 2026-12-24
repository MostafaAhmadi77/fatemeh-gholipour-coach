// Pill-shaped link for the public site. variant: dark | gold | ink | outline | light
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

const VARIANTS = {
  dark: 'bg-surface-raised text-white hover:bg-line-strong',
  ink: 'bg-ink text-white hover:bg-ink-deep', // dark pill on green banners
  gold: 'bg-sage text-ink shadow-glow hover:bg-sage-dark',
  outline: 'text-white ring-1 ring-inset ring-white/60 hover:ring-white',
  light: 'text-white ring-1 ring-inset ring-white/40 hover:bg-white/10',
};

export function LinkButton({ to, variant = 'gold', size = 'md', className, children, ...props }) {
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
