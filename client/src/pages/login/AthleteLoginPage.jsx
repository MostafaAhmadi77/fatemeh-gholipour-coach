// "/login" — athlete (student) login and sign-up. The coach has a separate page: /coach/login.
// URL options: ?tab=register (open sign-up) · ?pwa=1 (installed app start page)
import { useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { AuthCard, CodeStep, PhoneField } from '@/components/auth';
import { Button, SelectField, Tabs, TextField } from '@/components/ui';
import { demoAccounts } from '@/config/site';
import { useAuth } from '@/context/AuthContext';
import { athleteGoals } from '@/data/athleteGoals';
import { useOtpLogin } from '@/hooks/auth/useOtpLogin';
import { isValidMobile, parseNumber } from '@/utils/digits';

export default function AthleteLoginPage() {
  const [searchParams] = useSearchParams();
  const { session } = useAuth();
  const login = useOtpLogin({ role: 'athlete', redirectTo: '/athlete' });

  const [mode, setMode] = useState(searchParams.get('tab') === 'register' ? 'signup' : 'login');
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('');
  const [weight, setWeight] = useState('');

  // opening the installed app while logged in goes straight to the right panel
  if (session && searchParams.get('pwa')) {
    return <Navigate to={session.role === 'coach' ? '/coach' : '/athlete'} replace />;
  }

  const isSignup = mode === 'signup';
  const { errors, setErrors } = login;

  function validate() {
    const found = {};
    if (!isValidMobile(login.phoneDigits))
      found.phone = 'شماره باید با ۰۹ شروع شود و ۱۱ رقم باشد؛ مثل ۰۹۱۲۳۴۵۶۷۸۹.';
    if (isSignup) {
      if (name.trim().length < 2) found.name = 'نام خود را وارد کنید.';
      if (!goal) found.goal = 'هدف خود را انتخاب کنید.';
      const kg = parseNumber(weight);
      if (!(kg > 20 && kg < 300)) found.weight = 'وزن فعلی را بین ۲۰ تا ۳۰۰ کیلو وارد کنید.';
    }
    setErrors(found);
    return !Object.keys(found).length;
  }

  async function submitCode() {
    const signup = isSignup
      ? { name: name.trim(), goal, weightKg: parseNumber(weight) }
      : undefined;
    const result = await login.verifyCode(signup);
    if (result?.needsSignup) {
      setMode('signup');
      login.setStep('form');
      setErrors({ phone: 'این شماره هنوز ثبت‌نام نکرده؛ اطلاعاتت را کامل کن و دوباره کد بگیر.' });
    }
  }

  return (
    <AuthCard
      title="پنل شاگرد"
      subtitle={
        isSignup
          ? 'حساب بساز؛ مستقیم به مربی‌ات، سارا احمدی، وصل می‌شوی'
          : 'به باشگاه آنلاین خوش آمدی'
      }
      footer={
        <>
          مربی هستی؟{' '}
          <Link to="/coach/login" className="text-lime">
            ورود مربی
          </Link>
        </>
      }
    >
      {login.step === 'form' ? (
        <>
          <Tabs
            className="mb-4 justify-center"
            value={mode}
            onChange={(next) => {
              setMode(next);
              setErrors({});
            }}
            items={[
              { id: 'login', label: 'ورود' },
              { id: 'signup', label: 'ثبت‌نام' },
            ]}
          />
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (validate()) login.requestCode();
            }}
            className="flex flex-col gap-3"
            noValidate
          >
            {isSignup && (
              <TextField
                label="نام و نام خانوادگی"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={errors.name}
              />
            )}
            <PhoneField value={login.phone} onChange={login.setPhone} error={errors.phone} />
            {isSignup && (
              <>
                <SelectField
                  label="هدف"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  error={errors.goal}
                >
                  <option value="">انتخاب کنید</option>
                  {athleteGoals.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </SelectField>
                <TextField
                  label="وزن فعلی (کیلو)"
                  dir="ltr"
                  inputMode="decimal"
                  placeholder="62"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  error={errors.weight}
                />
              </>
            )}
            <Button type="submit" disabled={login.busy} block>
              {login.busy ? 'در حال ارسال…' : 'دریافت کد ورود'}
            </Button>
            <p className="bg-ink text-mute rounded-xl p-3 text-center text-xs leading-6">
              نسخه نمایشی · شاگرد نمونه: <b dir="ltr">{demoAccounts.athletePhone}</b>
            </p>
          </form>
        </>
      ) : (
        <CodeStep login={login} onSubmit={submitCode} />
      )}
    </AuthCard>
  );
}
