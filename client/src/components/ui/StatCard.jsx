// Number + label tile used on panel dashboards. `highlight` makes it gold.
import { cn } from '@/utils/cn';

export function StatCard({ value, label, icon, highlight = false }) {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-col gap-1 rounded-[22px] p-3.5 sm:p-5',
        highlight ? 'bg-gold text-ink' : 'border-line/60 bg-surface-card border',
      )}
    >
      <span className={highlight ? 'text-ink' : 'text-gold'}>{icon}</span>
      <span className="text-2xl font-black sm:text-3xl">{value}</span>
      <span className={cn('text-xs sm:text-sm', highlight ? 'text-ink/70' : 'text-mute')}>
        {label}
      </span>
    </div>
  );
}
