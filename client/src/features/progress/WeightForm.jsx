// "وزن امروز" input on the athlete's progress page.
import { useState } from 'react';
import { Button, TextField } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useAddWeight } from '@/hooks/api/useAthletes';
import { parseNumber } from '@/utils/digits';

export function WeightForm({ athleteId }) {
  const toast = useToast();
  const addWeight = useAddWeight(athleteId);
  const [value, setValue] = useState('');
  const [error, setError] = useState();

  async function submit(event) {
    event.preventDefault();
    const kg = parseNumber(value);
    if (!(kg > 20 && kg < 300)) return setError('وزن را بین ۲۰ تا ۳۰۰ کیلو وارد کنید.');
    setError(undefined);
    await addWeight.mutateAsync(kg);
    setValue('');
    toast('وزن ثبت شد ✅');
  }

  return (
    <form onSubmit={submit} className="flex items-end gap-2">
      <div className="flex-1">
        <TextField
          label="وزن امروز (کیلو)"
          inputMode="decimal"
          dir="ltr"
          placeholder="62.4"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          error={error}
        />
      </div>
      <Button type="submit" disabled={addWeight.isPending}>
        ثبت
      </Button>
    </form>
  );
}
