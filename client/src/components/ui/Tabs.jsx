// Pill tabs and a toggle chip.
//   <Tabs items={[{ id, label }]} value={tab} onChange={setTab} />
import { cn } from '@/utils/cn';

export function Tabs({ items, value, onChange, className }) {
  return (
    <div role="tablist" className={cn('flex flex-wrap gap-1.5', className)}>
      {items.map((item) => (
        <button
          key={item.id}
          role="tab"
          type="button"
          aria-selected={item.id === value}
          onClick={() => onChange(item.id)}
          className={cn(
            'rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition',
            item.id === value
              ? 'border-gold bg-gold/10 text-gold'
              : 'border-line bg-surface-raised hover:border-gold/60 text-white',
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export function Chip({ on, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={!!on}
      onClick={onClick}
      className={cn(
        'rounded-full border px-3 py-1.5 text-xs font-medium transition',
        on
          ? 'border-gold text-gold'
          : 'border-line bg-surface-raised hover:border-gold/60 text-white',
      )}
    >
      {children}
    </button>
  );
}
