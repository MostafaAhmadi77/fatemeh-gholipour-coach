// List of an athlete's medical tests with «مشاهده» (opens the file) and optional delete.
// Used on the athlete's «آزمایش‌ها» page and on the coach's athlete page.
import { useState } from 'react';
import { Badge, Button, EmptyState, Icon, Loader } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useMedicalTestActions, useMedicalTests } from '@/hooks/api/useMedicalTests';
import { medicalTestsApi } from '@/services/api';
import { longDate } from '@/utils/dates';
import { toPersianDigits } from '@/utils/digits';
import { openDataUrl } from './prepareMedicalFile';

export function MedicalTestList({
  athleteId,
  canDelete = false,
  empty = 'هنوز آزمایشی ثبت نشده.',
}) {
  const toast = useToast();
  const { data: tests = [], isLoading } = useMedicalTests(athleteId);
  const { remove } = useMedicalTestActions(athleteId);
  const [opening, setOpening] = useState(null);

  async function open(test) {
    setOpening(test.id);
    try {
      const full = await medicalTestsApi.get(athleteId, test.id);
      openDataUrl(full.dataUrl);
    } catch (error) {
      toast(error.message);
    } finally {
      setOpening(null);
    }
  }

  async function del(test) {
    if (!window.confirm(`«${test.title}» حذف شود؟`)) return;
    try {
      await remove.mutateAsync(test.id);
    } catch (error) {
      toast(error.message);
    }
  }

  if (isLoading) return <Loader />;
  if (!tests.length) return <EmptyState title={empty} />;

  return (
    <ul className="flex flex-col gap-2">
      {tests.map((test) => (
        <li key={test.id} className="bg-ink/60 flex flex-wrap items-center gap-3 rounded-2xl p-3">
          <span className="bg-emerald/20 text-sage grid h-10 w-10 place-items-center rounded-xl text-[11px] font-black">
            {test.kind === 'pdf' ? 'PDF' : <Icon name="camera" className="h-5 w-5" />}
          </span>
          <div className="min-w-0 flex-1">
            <b className="block truncate text-sm">{test.title}</b>
            <span className="text-mute text-xs">
              {longDate(test.date)} · {toPersianDigits(test.sizeKb)} کیلوبایت
            </span>
          </div>
          {test.kind === 'pdf' && !test.hasText && <Badge tone="warn">PDF اسکن‌شده</Badge>}
          <Button
            size="sm"
            variant="ghost"
            onClick={() => open(test)}
            disabled={opening === test.id}
          >
            <Icon name="eye" className="h-4 w-4" /> مشاهده
          </Button>
          {canDelete && (
            <Button size="sm" variant="danger" onClick={() => del(test)} aria-label="حذف">
              <Icon name="trash" className="h-4 w-4" />
            </Button>
          )}
        </li>
      ))}
    </ul>
  );
}
