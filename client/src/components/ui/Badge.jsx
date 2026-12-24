// Small rounded label. tone: gold | mute | danger | warn | rose
import { cn } from '@/utils/cn';

const TONES = {
  gold: 'bg-gold/15 text-gold',
  mute: 'bg-surface-raised text-soft',
  danger: 'bg-danger/15 text-danger',
  warn: 'bg-warn/15 text-warn',
  rose: 'bg-rose text-white',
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
