// Small rounded label. tone: gold (sage) | mute | danger | warn | rose (solid green)
import { cn } from '@/utils/cn';

const TONES = {
  gold: 'bg-sage/15 text-sage',
  mute: 'bg-surface-raised text-soft',
  danger: 'bg-danger/15 text-danger',
  warn: 'bg-warn/15 text-warn',
  rose: 'bg-emerald text-white',
};

export function Badge({ children, tone = 'gold', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11.5px] font-bold',
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
