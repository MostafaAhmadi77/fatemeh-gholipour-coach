// Extra parts of a program written with the AI assistant: warm-up (before the days),
// corrective exercises, weekly progression and cool-down (after the days). Renders nothing otherwise.
import { Card, CardTitle } from '@/components/ui';
import { toPersianDigits } from '@/utils/digits';

function ItemList({ title, items }) {
  if (!items?.length) return null;
  return (
    <Card>
      <CardTitle className="text-sage mb-3">{title}</CardTitle>
      <ul className="flex flex-col gap-2">
        {items.map((item, i) => (
          <li key={i} className="bg-ink/60 rounded-2xl px-4 py-3 text-sm">
            <div className="flex flex-wrap justify-between gap-2">
              <b>{item.name}</b>
              {item.dose && <span className="text-soft">{toPersianDigits(item.dose)}</span>}
            </div>
            {item.note && <p className="text-mute mt-1 text-xs leading-6">{item.note}</p>}
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function ProgramExtras({ extras, part }) {
  if (!extras) return null;
  if (part === 'before') return <ItemList title="گرم کردن قبل از هر جلسه" items={extras.warmup} />;
  return (
    <>
      <ItemList title="حرکات اصلاحی" items={extras.correctives} />
      {extras.progression?.length > 0 && (
        <Card>
          <CardTitle className="text-sage mb-3">پیشرفت هفته‌به‌هفته</CardTitle>
          <ol className="flex flex-col gap-2 text-sm leading-7">
            {extras.progression.map((step, i) => (
              <li key={i}>
                <b>هفته {toPersianDigits(step.week)}:</b>{' '}
                <span className="text-soft">{step.text}</span>
              </li>
            ))}
          </ol>
        </Card>
      )}
      {extras.cooldown && (
        <Card className="text-soft text-sm leading-7">
          <b className="text-sage">سرد کردن:</b> {extras.cooldown}
        </Card>
      )}
    </>
  );
}
