// Request form step: height + weight (prefilled from the athlete profile, saved back on generate),
// live BMI, and which of the athlete's medical tests are sent to the AI (images as vision input,
// PDFs as extracted text).
import { useEffect } from 'react';
import { Chip, TextField } from '@/components/ui';
import { BmiGauge } from '@/features/health/BmiGauge';
import { useAthlete } from '@/hooks/api/useAthletes';
import { useMedicalTests } from '@/hooks/api/useMedicalTests';
import { latestWeight } from '@/utils/athlete';
import { computeBmi } from '@/utils/bmi';
import { shortDate } from '@/utils/dates';
import { parseNumber, toPersianDigits } from '@/utils/digits';

export const MAX_TESTS = 6;

export function HealthInput({ athleteId, value, onChange }) {
  const { data: athlete } = useAthlete(athleteId);
  // Text-only assistant: only PDF tests (extracted text) can be sent; photo tests stay on the athlete page.
  const { data: allTests = [] } = useMedicalTests(athleteId);
  const tests = allTests.filter((t) => t.kind === 'pdf');
  const set = (patch) => onChange({ ...value, ...patch });

  // Prefill once the profile has loaded (only fields the coach hasn't typed yet).
  useEffect(() => {
    if (!athlete) return;
    onChange((current) => ({
      ...current,
      height: current.height || (athlete.heightCm ? toPersianDigits(athlete.heightCm) : ''),
      weight:
        current.weight || (latestWeight(athlete) ? toPersianDigits(latestWeight(athlete)) : ''),
    }));
  }, [athlete, onChange]);

  const toggle = (id) =>
    set({
      testIds: value.testIds.includes(id)
        ? value.testIds.filter((t) => t !== id)
        : [...value.testIds, id].slice(-MAX_TESTS),
    });

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-[140px_140px_1fr] sm:items-end">
        <TextField
          label="قد (سانتی‌متر)"
          inputMode="decimal"
          dir="ltr"
          value={value.height}
          onChange={(e) => set({ height: e.target.value })}
        />
        <TextField
          label="وزن (کیلو)"
          inputMode="decimal"
          dir="ltr"
          value={value.weight}
          onChange={(e) => set({ weight: e.target.value })}
        />
        <BmiGauge bmi={computeBmi(parseNumber(value.height), parseNumber(value.weight))} />
      </div>
      <div>
        <p className="text-soft mb-2 text-[13px] font-medium">
          آزمایش‌هایی که برای دستیار ارسال شود (حداکثر {toPersianDigits(MAX_TESTS)})
        </p>
        {tests.length ? (
          <div className="flex flex-wrap gap-2">
            {tests.map((t) => (
              <Chip key={t.id} on={value.testIds.includes(t.id)} onClick={() => toggle(t.id)}>
                📄 {t.title} · {shortDate(t.date)}
              </Chip>
            ))}
          </div>
        ) : (
          <p className="text-mute text-xs">
            این شاگرد هنوز آزمایشی ارسال نکرده (از بخش «آزمایش‌ها» در پنل خودش).
          </p>
        )}
      </div>
    </div>
  );
}
