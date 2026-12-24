// "/signup" — athlete sign-up: name, phone, password, program type (preselected from
// ?program=...), optional current weight. Then straight into the personalized dashboard.
import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AuthCard, PasswordField, PhoneField } from '@/components/auth';
import { Button, SelectField, TextField } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { useCatalog } from '@/hooks/api/useCatalog';
import { authApi } from '@/services/api';
import { isValidMobile, onlyDigits, parseNumber } from '@/utils/digits';

export default function SignupPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const { programTypes } = useCatalog();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    password: '',
    programTypeId: params.get('program') ?? 'weight-loss',
    weight: '',
  });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  async function submit(event) {
    event.preventDefault();
    const next = {};
    const weightKg = form.weight ? parseNumber(form.weight) : null;
    if (form.name.trim().length < 2) next.name = 'نام خود را وارد کنید.';
    if (!isValidMobile(form.phone)) next.phone = 'شماره باید با ۰۹ شروع شود و ۱۱ رقم باشد.';
    if (form.password.length < 6) next.password = 'رمز عبور حداقل ۶ کاراکتر باشد.';
    if (form.weight && !(weightKg > 20 && weightKg < 300))
      next.weight = 'وزن را بین ۲۰ تا ۳۰۰ وارد کنید.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      const result = await authApi.signup({
        name: form.name.trim(),
        phone: onlyDigits(form.phone),
        password: form.password,
        programTypeId: form.programTypeId,
        weightKg,
      });
      signIn(result);
      navigate('/athlete', { replace: true });
    } catch (error) {
      setErrors({ form: error.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthCard
      title="ثبت‌نام شاگرد"
      subtitle="حساب بساز؛ پنل تو بر اساس نوع برنامه‌ای که انتخاب می‌کنی چیده می‌شود."
      footer={
        <>
          قبلاً ثبت‌نام کردی؟{' '}
          <Link to="/login" className="text-gold font-bold">
            وارد شو
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <TextField
          label="نام"
          value={form.name}
          onChange={(e) => set('name')(e.target.value)}
          error={errors.name}
          autoComplete="name"
        />
        <PhoneField value={form.phone} onChange={set('phone')} error={errors.phone} />
        <PasswordField
          label="رمز عبور دلخواه"
          value={form.password}
          onChange={set('password')}
          error={errors.password}
          autoComplete="new-password"
          hint="حداقل ۶ کاراکتر"
        />
        <SelectField
          label="نوع برنامه"
          value={form.programTypeId}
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
        <Button type="submit" size="lg" block disabled={busy}>
          {busy ? 'در حال ساخت حساب…' : 'ساخت حساب و ورود'}
        </Button>
      </form>
    </AuthCard>
  );
}
