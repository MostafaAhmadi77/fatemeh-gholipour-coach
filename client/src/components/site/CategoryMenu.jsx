// Category menu for courses / program types / testimonials. Scrolls sideways on phones.
//   <CategoryMenu items={[{ id, label, count? }]} value={id} onChange={setId} />
import { cn } from '@/utils/cn';
import { toPersianDigits } from '@/utils/digits';

export function CategoryMenu({ items, value, onChange, label = 'دسته‌بندی' }) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={cn(
              'flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm transition',
              active
                ? 'bg-sage text-ink shadow-glow'
                : 'bg-surface-card text-soft ring-line hover:ring-sage ring-1 ring-inset',
            )}
          >
            {item.label}
            {item.count !== undefined && (
              <span
                className={cn(
                  'rounded-full px-2 text-[11px]',
                  active ? 'bg-ink/15 text-ink' : 'bg-surface-raised text-mute',
                )}
              >
                {toPersianDigits(item.count)}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
