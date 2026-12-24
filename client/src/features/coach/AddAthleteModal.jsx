// Coach's «افزودن شاگرد» dialog: name, phone, password, program type, optional weight.
// The coach then gives the phone + password to the athlete to log in.
import { useState } from 'react';
import { PasswordField, PhoneField } from '@/components/auth';
import { Button, Modal, SelectField, TextField } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useAddAthlete } from '@/hooks/api/useAthletes';
import { useCatalog } from '@/hooks/api/useCatalog';
import { isValidMobile, onlyDigits, parseNumber } from '@/utils/digits';

const EMPTY = { name: '', phone: '', password: '', programTypeId: '', weight: '' };

export function AddAthleteModal({ open, onClose }) {
  const { programTypes } = useCatalog();
  const addAthlete = useAddAthlete();
  const toast = useToast();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));
  const programTypeId = form.programTypeId || programTypes[0]?.id || '';

  function close() {
    setForm(EMPTY);
    setErrors({});
    onClose();
  }

  async function submit(event) {
    event.preventDefault();
    const weightKg = form.weight ? parseNumber(form.weight) : null;
    const next = {};
    if (form.name.trim().length < 2) next.name = 'نام شاگرد را وارد کنید.';
    if (!isValidMobile(form.phone)) next.phone = 'شماره باید با ۰۹ شروع شود و ۱۱ رقم باشد.';
    if (form.password.length < 6) next.password = 'رمز عبور حداقل ۶ کاراکتر باشد.';
    if (form.weight && !(weightKg > 20 && weightKg < 300))
      next.weight = 'وزن را بین ۲۰ تا ۳۰۰ وارد کنید.';
    setErrors(next);
    if (Object.keys(next).length) return;

    try {
      await addAthlete.mutateAsync({
        name: form.name.trim(),
        phone: onlyDigits(form.phone),
        password: form.password,
        programTypeId,
        weightKg,
      });
      toast(`${form.name.trim()} اضافه شد ✅`);
      close();
    } catch (error) {
      setErrors({ form: error.message });
    }
  }

  return (
    <Modal open={open} onClose={close} title="افزودن شاگرد">
      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <TextField
          label="نام شاگرد"
          value={form.name}
          onChange={(e) => set('name')(e.target.value)}
          error={errors.name}
        />
        <PhoneField value={form.phone} onChange={set('phone')} error={errors.phone} />
        <PasswordField
          label="رمز عبور برای شاگرد"
          value={form.password}
          onChange={set('password')}
          error={errors.password}
          autoComplete="new-password"
          hint="این رمز و شماره را به شاگرد بدهید تا وارد شود."
        />
        <SelectField
          label="نوع برنامه"
          value={programTypeId}
          onChange={(e) => set('programTypeId')(e.target.value)}
        >
          {programTypes.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </SelectField>
        <TextField
          label="وزن فعلی (کیلو، اختیاری)"
          inputMode="decimal"
          dir="ltr"
          value={form.weight}
          onChange={(e) => set('weight')(e.target.value)}
          error={errors.weight}
        />
        {errors.form && (
          <p className="bg-danger/10 text-danger rounded-xl p-3 text-sm">{errors.form}</p>
        )}
        <Button type="submit" size="lg" block disabled={addAthlete.isPending}>
          {addAthlete.isPending ? 'در حال ساخت حساب…' : 'افزودن شاگرد'}
        </Button>
      </form>
    </Modal>
  );
}
