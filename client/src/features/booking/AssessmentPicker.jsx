// Step 1 of booking: choose the assessment type.
import { Icon } from '@/components/ui';
import { cn } from '@/utils/cn';
import { formatPrice } from '@/utils/formatPrice';
import { toPersianDigits } from '@/utils/digits';

export function AssessmentPicker({ assessments, value, onChange }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="نوع معاینه">
      {assessments.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(item.id)}
            className={cn(
              'flex items-start gap-3 rounded-2xl p-4 text-right transition',
              active
                ? 'bg-sage text-ink shadow-glow'
                : 'ring-line hover:ring-sage bg-surface-card ring-1',
            )}
          >
            <span
              className={cn(
                'grid h-10 w-10 shrink-0 place-items-center rounded-xl',
                active ? 'bg-ink/15 text-ink' : 'bg-emerald/20 text-sage',
              )}
            >
              <Icon name={item.icon} />
            </span>
            <span className="min-w-0">
              <b className="block">{item.title}</b>
              <span className={cn('text-xs', active ? 'text-ink/70' : 'text-mute')}>
                {toPersianDigits(item.durationMin)} دقیقه · {formatPrice(item.price)} تومان
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
