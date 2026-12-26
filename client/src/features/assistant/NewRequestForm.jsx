// Steps 2–5 of a new request: angle photos, height/weight + medical tests, coach draft, generate.
import { useState } from 'react';
import { parseNumber } from '@/utils/digits';
import { Button, Card, CardTitle, Icon } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useAssistantActions } from '@/hooks/api/useAssistant';
import { DraftInput, LEVELS } from './DraftInput';
import { GeneratingCard } from './GeneratingCard';
import { HealthInput } from './HealthInput';
import { PhotoUploader } from './PhotoUploader';

const Step = ({ number, title, hint, children }) => (
  <Card className="flex flex-col gap-3">
    <div>
      <CardTitle>
        <span className="text-sage">{number}.</span> {title}
      </CardTitle>
      {hint && <p className="text-mute mt-1 text-xs leading-6">{hint}</p>}
    </div>
    {children}
  </Card>
);

export function NewRequestForm({ athleteId, onCreated }) {
  const toast = useToast();
  const { create } = useAssistantActions(athleteId);
  const [photos, setPhotos] = useState([]);
  const [draft, setDraft] = useState({ draftText: '', level: LEVELS[0], notes: '' });
  const [health, setHealth] = useState({ height: '', weight: '', testIds: [] });

  async function generate() {
    if (!photos.length && !draft.draftText.trim())
      return toast('حداقل یک عکس یا پیش‌نویس برنامه لازم است');
    try {
      const request = await create.mutateAsync({
        athleteId,
        photos,
        ...draft,
        heightCm: parseNumber(health.height) || null,
        weightKg: parseNumber(health.weight) || null,
        medicalTestIds: health.testIds,
      });
      onCreated(request.id);
    } catch (error) {
      toast(error.message);
    }
  }

  if (create.isPending) return <GeneratingCard />;

  return (
    <div className="flex flex-col gap-4">
      <Step
        number="۲"
        title="عکس‌های شاگرد"
        hint="از جلو، پشت و دو پهلو؛ ایستاده، نور یکنواخت، لباس ورزشی جذب، فاصله ۲ تا ۳ متر. ۱ تا ۶ عکس. عکس‌ها قبل از ارسال کوچک می‌شوند."
      >
        <PhotoUploader photos={photos} onChange={setPhotos} />
      </Step>
      <Step
        number="۳"
        title="قد، وزن و آزمایش‌ها"
        hint="از پروفایل شاگرد پر شده؛ تغییرش در پروفایل هم ذخیره می‌شود. دستیار BMI و نتایج آزمایش‌ها را در تمرین و تغذیه لحاظ می‌کند (بدون تشخیص پزشکی)."
      >
        <HealthInput athleteId={athleteId} value={health} onChange={setHealth} />
      </Step>
      <Step
        number="۴"
        title="پیش‌نویس برنامه شما"
        hint="هر روز در یک خط: نام روز، سپس حرکات با ست×تکرار. یا برنامه فعلی شاگرد را بارگذاری کن."
      >
        <DraftInput athleteId={athleteId} value={draft} onChange={setDraft} />
      </Step>
      <Button size="lg" onClick={generate}>
        <Icon name="sparkle" className="h-5 w-5" /> ساخت تحلیل و برنامه حرفه‌ای
      </Button>
    </div>
  );
}
