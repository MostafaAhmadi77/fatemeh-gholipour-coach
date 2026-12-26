// Short verdict on the coach's draft (summary, strengths, main gaps) from the comparison call.
import { Card, CardTitle } from '@/components/ui';

const List = ({ title, items, className }) =>
  items.length ? (
    <div>
      <p className={`text-xs font-bold ${className}`}>{title}</p>
      <ul className="text-soft mt-1 list-disc ps-5 text-sm leading-7">
        {items.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  ) : null;

export function VerdictCard({ verdict }) {
  if (!verdict || (!verdict.summary && !verdict.strengths.length && !verdict.gaps.length))
    return null;
  return (
    <Card className="flex flex-col gap-3">
      <CardTitle>جمع‌بندی پیش‌نویس شما</CardTitle>
      {verdict.summary && <p className="text-soft text-sm leading-7">{verdict.summary}</p>}
      <div className="grid gap-3 md:grid-cols-2">
        <List title="نقاط قوت" items={verdict.strengths} className="text-sage" />
        <List title="کمبودهای اصلی" items={verdict.gaps} className="text-warn" />
      </div>
    </Card>
  );
}
