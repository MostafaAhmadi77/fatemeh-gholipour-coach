// «نیازسنجی شاگرد»: every need/risk the assistant found (from all of the athlete's dimensions),
// why it matters and what the program does about it. High priority first.
import { Badge, Card, CardTitle } from '@/components/ui';
import { PRIORITY_TONES } from './diffTypes';

export function NeedsCard({ needs }) {
  if (!needs?.length) return null;
  return (
    <Card className="flex flex-col gap-3">
      <CardTitle>نیازسنجی شاگرد</CardTitle>
      <ul className="grid gap-2 md:grid-cols-2">
        {needs.map((n, i) => (
          <li key={i} className="bg-ink/60 rounded-xl p-3">
            <div className="flex flex-wrap items-center gap-2">
              <b className="text-sm">{n.need}</b>
              <Badge tone={PRIORITY_TONES[n.priority]}>{n.priority}</Badge>
              {n.area && <span className="text-mute text-[11px]">{n.area}</span>}
            </div>
            {n.why && <p className="text-soft mt-1 text-xs leading-6">{n.why}</p>}
            {n.action && <p className="text-sage mt-1 text-xs leading-6">↳ {n.action}</p>}
          </li>
        ))}
      </ul>
    </Card>
  );
}
