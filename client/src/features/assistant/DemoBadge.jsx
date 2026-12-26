// Shows whether the assistant runs on a real AI model or in demo mode (no API key on the server).
import { Badge } from '@/components/ui';

export function DemoBadge({ mode, model }) {
  if (!mode) return null;
  return mode === 'demo' ? (
    <Badge tone="warn">حالت نمایشی — کلید هوش مصنوعی تنظیم نشده</Badge>
  ) : (
    <Badge>مدل: {model}</Badge>
  );
}
