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
                ? 'bg-espresso text-ivory shadow-soft'
                : 'ring-sand hover:ring-gold bg-white/70 ring-1',
            )}
          >
            <span
              className={cn(
                'grid h-10 w-10 shrink-0 place-items-center rounded-xl',
                active ? 'bg-gold text-espresso' : 'bg-cream text-gold-deep',
              )}
            >
              <Icon name={item.icon} />
            </span>
            <span className="min-w-0">
              <b className="block">{item.title}</b>
              <span className={cn('text-xs', active ? 'text-mute' : 'text-taupe')}>
                {toPersianDigits(item.durationMin)} دقیقه · {formatPrice(item.price)} تومان
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
