// What the assistant changed compared with the coach's draft, and why.
import { Card, CardTitle, Icon } from '@/components/ui';

export function ChangesCard({ changes }) {
  if (!changes?.length) return null;
  return (
    <Card>
      <CardTitle className="mb-3">تغییرات نسبت به پیش‌نویس شما</CardTitle>
      <ul className="flex flex-col gap-2.5">
        {changes.map((c, i) => (
          <li key={i} className="flex gap-2 text-sm leading-7">
            <Icon name="check" className="text-sage mt-1.5 h-4 w-4 shrink-0" />
            <span>
              {c.change}
              {c.reason && <span className="text-mute"> — {c.reason}</span>}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
