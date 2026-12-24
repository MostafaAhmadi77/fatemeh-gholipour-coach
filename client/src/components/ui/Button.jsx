// Pill button with variants (primary | ghost | outline | danger | subtle) and sizes (sm | md | lg).
import { forwardRef } from 'react';
import { cn } from '@/utils/cn';

const VARIANTS = {
  primary: 'bg-sage text-ink hover:bg-sage-dark shadow-glow',
  ghost: 'bg-transparent text-white ring-1 ring-inset ring-line hover:ring-sage hover:text-sage',
  outline: 'bg-surface-card text-white ring-1 ring-inset ring-line hover:ring-sage',
  danger: 'bg-transparent text-danger ring-1 ring-inset ring-danger/40 hover:bg-danger/10',
  subtle: 'bg-surface-raised text-white hover:bg-line-strong',
};

const SIZES = {
  sm: 'h-9 px-3.5 text-[13px] rounded-full gap-1.5',
  md: 'h-11 px-5 text-sm rounded-full gap-2',
  lg: 'h-14 px-7 text-base rounded-full gap-2.5',
};

export const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', block = false, className, type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        'focus-visible:ring-sage inline-flex select-none items-center justify-center font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-50',
        VARIANTS[variant],
        SIZES[size],
        block && 'w-full',
        className,
      )}
      {...props}
    />
  );
});
