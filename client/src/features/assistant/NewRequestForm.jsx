// Steps 2–5 of a new request (no photos; text only): height/weight + medical tests, structured athlete info,
// coach draft, generate. A failed generation (e.g. AI credit used up) stays visible above the button.
import { useState } from 'react';
import { parseNumber } from '@/utils/digits';
import { Button, Card, CardTitle, Icon } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useAssistantActions } from '@/hooks/api/useAssistant';
import { AthleteInfoInput } from './AthleteInfoInput';
import { DraftInput } from './DraftInput';
import { GeneratingCard } from './GeneratingCard';
import { HealthInput } from './HealthInput';
import { emptyProfile } from './profileFields';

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
  const [draft, setDraft] = useState({ draftText: '' });
  const [info, setInfo] = useState(() => ({ profile: emptyProfile(), notes: '' }));
  const [health, setHealth] = useState({ height: '', weight: '', testIds: [] });
  const [error, setError] = useState('');

  async function generate() {
    // Draft is optional: with neither, the assistant designs from the athlete info alone.
    setError('');
    try {
      const request = await create.mutateAsync({
        athleteId,
        photos: [],
        draftText: draft.draftText,
        level: info.profile.level,
        notes: info.notes,
        profile: info.profile,
        heightCm: parseNumber(health.height) || null,
        weightKg: parseNumber(health.weight) || null,
        medicalTestIds: health.testIds,
      });
      onCreated(request.id);
    } catch (err) {
      setError(err.message);
      toast(err.message);
    }
  }

  if (create.isPending) return <GeneratingCard />;

  return (
    <div className="flex flex-col gap-4">
      <Step
        number="۲"
        title="قد، وزن و آزمایش‌ها"
        hint="از پروفایل شاگرد پر شده؛ تغییرش در پروفایل هم ذخیره می‌شود. دستیار BMI و نتایج آزمایش‌ها را در تمرین و تغذیه لحاظ می‌کند (بدون تشخیص پزشکی)."
      >
        <HealthInput athleteId={athleteId} value={health} onChange={setHealth} />
      </Step>
      <Step
        number="۳"
        title="اطلاعات شاگرد"
        hint="هرچه کامل‌تر، نیازسنجی و برنامه دستیار دقیق‌تر. در پروفایل شاگرد ذخیره می‌شود و دفعه بعد پر است."
      >
        <AthleteInfoInput athleteId={athleteId} value={info} onChange={setInfo} />
      </Step>
      <Step
        number="۴"
        title="پیش‌نویس برنامه شما"
        hint="هر روز در یک خط: نام روز، سپس حرکات با ست×تکرار. دستیار برنامه خودش را می‌نویسد و تفاوت‌ها را با دلیل نشان می‌دهد."
      >
        <DraftInput athleteId={athleteId} value={draft} onChange={setDraft} />
      </Step>
      {error && (
        <p role="alert" className="bg-danger/10 text-danger rounded-xl px-3 py-2 text-sm leading-7">
          ⚠️ {error}
        </p>
      )}
      <Button size="lg" onClick={generate}>
        <Icon name="sparkle" className="h-5 w-5" /> نیازسنجی، برنامه حرفه‌ای و مقایسه
      </Button>
    </div>
  );
}
