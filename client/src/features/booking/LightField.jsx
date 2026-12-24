// Text input styled for the public pages (booking form, sign-up).
import { forwardRef, useId } from 'react';
import { cn } from '@/utils/cn';

export const LightField = forwardRef(function LightField(
  { label, error, hint, className, as = 'input', ...props },
  ref,
) {
  const id = useId();
  const Control = as;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-soft text-[13px] font-medium">
        {label}
      </label>
      <Control
        ref={ref}
        id={id}
        aria-invalid={!!error}
        className={cn(
          'placeholder:text-mute/60 focus:border-sage focus:ring-sage bg-surface-raised w-full rounded-xl border px-4 py-3 text-sm text-white outline-none transition focus:ring-1',
          error ? 'border-danger' : 'border-line',
          as === 'textarea' && 'min-h-[88px] resize-y',
          className,
        )}
        {...props}
      />
      {error ? (
        <p className="text-danger text-xs">{error}</p>
      ) : hint ? (
        <p className="text-mute text-xs">{hint}</p>
      ) : null}
    </div>
  );
});
