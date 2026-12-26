// Loading state while the assistant analyses the photos and writes the program.
import { Card, Icon } from '@/components/ui';

export function GeneratingCard({ text = 'دستیار در حال تحلیل عکس‌ها و نوشتن برنامه است…' }) {
  return (
    <Card className="flex items-center gap-4" role="status" aria-live="polite">
      <span className="bg-emerald/30 text-sage grid h-12 w-12 shrink-0 animate-pulse place-items-center rounded-2xl">
        <Icon name="sparkle" className="h-6 w-6" />
      </span>
      <div>
        <b className="text-sm">{text}</b>
        <p className="text-mute mt-1 text-xs">ممکن است تا یک دقیقه طول بکشد؛ صفحه را نبند.</p>
      </div>
    </Card>
  );
}
