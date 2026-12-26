// Past assistant requests for the selected athlete (click to reopen one).
import { Badge, Card, CardTitle, EmptyState } from '@/components/ui';
import { shortDate } from '@/utils/dates';
import { toPersianDigits } from '@/utils/digits';
import { cn } from '@/utils/cn';

export const STATUS_LABELS = {
  generated: { text: 'در انتظار بررسی', tone: 'warn' },
  approved: { text: 'تأیید و ارسال شد', tone: 'gold' },
  rejected: { text: 'رد شد', tone: 'danger' },
};

export function RequestHistory({ requests, activeId, onOpen }) {
  return (
    <Card>
      <CardTitle className="mb-3">سابقه درخواست‌ها</CardTitle>
      {!requests.length ? (
        <EmptyState title="هنوز درخواستی برای این شاگرد ثبت نشده" />
      ) : (
        <ul className="flex flex-col gap-2">
          {requests.map((r) => {
            const status = STATUS_LABELS[r.status] ?? STATUS_LABELS.generated;
            return (
              <li key={r.id}>
                <button
                  type="button"
                  onClick={() => onOpen(r.id)}
                  className={cn(
                    'bg-ink/60 hover:ring-sage w-full rounded-2xl p-3 text-start transition hover:ring-1',
                    r.id === activeId && 'ring-sage ring-1',
                  )}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <b className="flex-1 text-sm">{r.title || 'برنامه'}</b>
                    <Badge tone={status.tone}>{status.text}</Badge>
                  </div>
                  <p className="text-mute mt-1 text-xs">
                    {shortDate(r.createdAt)} · {toPersianDigits(r.photoCount)} عکس · نسخه{' '}
                    {toPersianDigits(r.versions)}
                    {r.rating ? ` · ${toPersianDigits(r.rating)}★` : ''}
                    {r.mode === 'demo' ? ' · نمایشی' : ''}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
