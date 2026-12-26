// 1–5 clickable stars.
import { cn } from '@/utils/cn';

export function RatingInput({ value, onChange }) {
  return (
    <div className="flex gap-1" role="radiogroup" aria-label="امتیاز">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} ستاره`}
          onClick={() => onChange(n)}
          className="p-0.5"
        >
          <svg
            viewBox="0 0 24 24"
            className={cn(
              'h-7 w-7 transition',
              n <= (value ?? 0) ? 'fill-sage' : 'fill-line-strong',
            )}
          >
            <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
          </svg>
        </button>
      ))}
    </div>
  );
}
