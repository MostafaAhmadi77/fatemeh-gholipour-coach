// Section title for public pages: italic Latin eyebrow, Persian title, optional text.
import { cn } from '@/utils/cn';

export function SectionHeading({ eyebrow, title, text, align = 'start', dark = false, className }) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p dir="ltr" className={cn('eyebrow', align === 'center' ? 'text-center' : 'text-right')}>
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'mt-3 text-[28px] font-black leading-[1.35] sm:text-[38px]',
          dark ? 'text-ivory' : 'text-espresso',
        )}
      >
        {title}
      </h2>
      {text && <p className={cn('mt-4 leading-8', dark ? 'text-soft/80' : 'text-cocoa')}>{text}</p>}
    </div>
  );
}
