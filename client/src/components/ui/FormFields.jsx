// Labeled form controls: <TextField>, <SelectField>, <TextAreaField>. All share the same look.
import { forwardRef, useId } from 'react';
import { cn } from '@/utils/cn';

const controlClass =
  'w-full rounded-xl border border-line bg-ink px-3.5 py-2.5 text-sm text-white placeholder:text-mute/70 outline-none transition focus:border-lime focus:ring-1 focus:ring-lime';

function FieldWrapper({ label, error, hint, id, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-soft text-[13px] font-medium">
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-danger text-xs">{error}</p>
      ) : hint ? (
        <p className="text-mute text-xs">{hint}</p>
      ) : null}
    </div>
  );
}

export const TextField = forwardRef(function TextField(
  { label, error, hint, className, id, ...props },
  ref,
) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <FieldWrapper label={label} error={error} hint={hint} id={fieldId}>
      <input
        ref={ref}
        id={fieldId}
        aria-invalid={!!error}
        className={cn(controlClass, error && 'border-danger', className)}
        {...props}
      />
    </FieldWrapper>
  );
});

export function SelectField({ label, error, className, id, children, ...props }) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <FieldWrapper label={label} error={error} id={fieldId}>
      <select
        id={fieldId}
        className={cn(controlClass, 'appearance-none pe-3', className)}
        {...props}
      >
        {children}
      </select>
    </FieldWrapper>
  );
}

export function TextAreaField({ label, className, id, ...props }) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <FieldWrapper label={label} id={fieldId}>
      <textarea
        id={fieldId}
        className={cn(controlClass, 'min-h-[72px] resize-y', className)}
        {...props}
      />
    </FieldWrapper>
  );
}
