// "/athlete/medical" — the athlete uploads her medical tests (blood tests…) for the coach.
import { Card, CardTitle, PageHeader } from '@/components/ui';
import { MedicalTestList } from '@/features/medical/MedicalTestList';
import { MedicalTestUploader } from '@/features/medical/MedicalTestUploader';
import { useMe } from '@/hooks/api/useAthletes';

export default function MedicalTestsPage() {
  const { athleteId } = useMe();
  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="آزمایش‌های پزشکی"
        subtitle="عکس یا PDF آزمایش خون و … را بفرست تا مربی در طراحی برنامه تمرین و تغذیه در نظر بگیرد."
      />
      <Card className="flex flex-col gap-3">
        <CardTitle>ارسال آزمایش جدید</CardTitle>
        <MedicalTestUploader athleteId={athleteId} />
      </Card>
      <Card className="flex flex-col gap-3">
        <CardTitle>آزمایش‌های من</CardTitle>
        <MedicalTestList athleteId={athleteId} canDelete />
      </Card>
      <p className="text-mute text-xs leading-6">
        این اطلاعات فقط برای تو و مربی‌ات قابل مشاهده است و جایگزین نظر پزشک نیست.
      </p>
    </div>
  );
}
