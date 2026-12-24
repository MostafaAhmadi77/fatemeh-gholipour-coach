// Five small stars; `value` of them filled sage.
import { cn } from '@/utils/cn';

export function StarRating({ value = 5, className }) {
  return (
    <span className={cn('inline-flex gap-0.5', className)} aria-label={`${value} از ۵ ستاره`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          viewBox="0 0 24 24"
          className={cn('h-4 w-4', n <= value ? 'fill-sage' : 'fill-line-strong')}
        >
          <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
        </svg>
      ))}
    </span>
  );
}
