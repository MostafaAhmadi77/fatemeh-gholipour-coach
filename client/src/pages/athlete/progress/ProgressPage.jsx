// "/athlete/progress" — weight chart, log today's weight, form-check reports (if enabled).
import { Card, CardTitle, EmptyState, Loader, PageHeader } from '@/components/ui';
import { useMe } from '@/hooks/api/useAthletes';
import { useFormChecks } from '@/hooks/api/useFormChecks';
import { FormReportList } from '@/features/formCheck/FormReportList';
import { WeightChart } from '@/features/progress/WeightChart';
import { WeightForm } from '@/features/progress/WeightForm';
import { useMyModules } from '@/features/athlete/useMyModules';
import { latestWeight } from '@/utils/athlete';
import { toPersianDigits } from '@/utils/digits';

export default function ProgressPage() {
  const { athleteId, data: athlete, isLoading } = useMe();
  const reports = useFormChecks(athleteId);
  const { has } = useMyModules();

  if (isLoading) return <Loader />;
  if (!athlete) return <EmptyState title="اطلاعات شاگرد پیدا نشد" />;

  const change = latestWeight(athlete) - athlete.startWeight;
  const subtitle = athlete.startWeight
    ? `شروع ${toPersianDigits(athlete.startWeight)} کیلو · الان ${toPersianDigits(latestWeight(athlete))} کیلو (${
        change > 0 ? '+' : '−'
      }${toPersianDigits(Math.abs(change).toFixed(1))})`
    : 'اولین وزنت را ثبت کن تا روندت را ببینی.';

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="پیشرفت من" subtitle={subtitle} />
      <Card>
        <CardTitle className="mb-3">روند وزن</CardTitle>
        <WeightChart weights={athlete.weights} height={280} />
        <div className="mt-4 max-w-sm">
          <WeightForm athleteId={athleteId} />
        </div>
      </Card>
      {has('formCheck') && (
        <Card>
          <CardTitle className="mb-3">گزارش‌های بررسی فرم</CardTitle>
          {reports.isLoading ? <Loader /> : <FormReportList reports={reports.data ?? []} />}
        </Card>
      )}
    </div>
  );
}
