// Coach card on the athlete page: height (cm) + current weight (kg) → BMI. Saving a new weight also
// logs it in the athlete's weight history (same as the athlete logging it herself).
import { useEffect, useState } from 'react';
import { Button, Card, CardTitle, TextField } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useUpdateAthlete } from '@/hooks/api/useAthletes';
import { latestWeight } from '@/utils/athlete';
import { computeBmi } from '@/utils/bmi';
import { parseNumber, toPersianDigits } from '@/utils/digits';
import { BmiGauge } from './BmiGauge';

export function BodyStatsCard({ athlete }) {
  const toast = useToast();
  const update = useUpdateAthlete(athlete.id);
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  useEffect(() => {
    setHeight(athlete.heightCm ? toPersianDigits(athlete.heightCm) : '');
    setWeight(latestWeight(athlete) ? toPersianDigits(latestWeight(athlete)) : '');
  }, [athlete]);

  const heightCm = parseNumber(height);
  const weightKg = parseNumber(weight);
  const bmi = computeBmi(heightCm, weightKg);

  async function save() {
    if (!(heightCm >= 100 && heightCm <= 230))
      return toast('قد را بین ۱۰۰ تا ۲۳۰ سانتی‌متر وارد کنید');
    if (!(weightKg > 20 && weightKg < 300)) return toast('وزن را بین ۲۰ تا ۳۰۰ کیلو وارد کنید');
    try {
      await update.mutateAsync({ heightCm, weightKg });
      toast('قد و وزن ذخیره شد ✅');
    } catch (error) {
      toast(error.message);
    }
  }

  return (
    <Card className="flex flex-col gap-4">
      <CardTitle>قد، وزن و BMI</CardTitle>
      <div className="grid grid-cols-2 gap-3">
        <TextField
          label="قد (سانتی‌متر)"
          inputMode="decimal"
          dir="ltr"
          placeholder="163"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
        <TextField
          label="وزن فعلی (کیلو)"
          inputMode="decimal"
          dir="ltr"
          placeholder="62.5"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
      </div>
      <BmiGauge bmi={bmi} />
      <Button size="sm" className="self-start" onClick={save} disabled={update.isPending}>
        ذخیره قد و وزن
      </Button>
    </Card>
  );
}
