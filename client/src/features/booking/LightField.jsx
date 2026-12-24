// Text input styled for the light public pages (booking form, sign-up).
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
      <label htmlFor={id} className="text-cocoa text-[13px] font-medium">
        {label}
      </label>
      <Control
        ref={ref}
        id={id}
        aria-invalid={!!error}
        className={cn(
          'text-espresso placeholder:text-taupe/60 focus:border-gold-deep focus:ring-gold-deep w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:ring-1',
          error ? 'border-danger' : 'border-sand',
          as === 'textarea' && 'min-h-[88px] resize-y',
          className,
        )}
        {...props}
      />
      {error ? (
        <p className="text-rose text-xs">{error}</p>
      ) : hint ? (
        <p className="text-taupe text-xs">{hint}</p>
      ) : null}
    </div>
  );
});
