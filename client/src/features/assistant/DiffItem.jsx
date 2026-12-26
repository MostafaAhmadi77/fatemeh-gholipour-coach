// One coach-vs-assistant difference: type + importance badges, both versions, the reason (and its need).
import { Badge } from '@/components/ui';
import { cn } from '@/utils/cn';
import { IMPORTANCE, diffType } from './diffTypes';

export function DiffItem({ diff }) {
  const type = diffType(diff.type);
  const importance = IMPORTANCE[diff.importance] ?? IMPORTANCE.medium;
  return (
    <li className="border-line rounded-xl border p-2.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className={cn('rounded-full px-2 py-0.5 text-[11px] font-bold', type.chip)}>
          {type.label}
        </span>
        <Badge tone={importance.tone}>{importance.label}</Badge>
        {diff.need && <span className="text-mute text-[11px]">نیاز: {diff.need}</span>}
      </div>
      <p className="mt-1.5 text-sm leading-7">
        {diff.coach && <span className="text-danger/90 line-through">{diff.coach}</span>}
        {diff.coach && diff.assistant && <span className="text-mute"> ← </span>}
        {diff.assistant && <span className="text-sage">{diff.assistant}</span>}
      </p>
      {diff.reason && diff.reason !== '—' && (
        <p className="text-soft text-xs leading-6">چرا: {diff.reason}</p>
      )}
    </li>
  );
}
