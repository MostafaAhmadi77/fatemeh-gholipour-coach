// Small rounded label. tone: lime | mute | danger
import { cn } from '@/utils/cn';

const TONES = {
  lime: 'bg-lime/15 text-lime',
  mute: 'bg-surface-raised text-soft',
  danger: 'bg-danger/15 text-danger',
};

export function Badge({ children, tone = 'lime', className }) {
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
