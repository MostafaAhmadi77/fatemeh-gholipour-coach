// "/coach/login" — the coach's own login page, separate from the athlete login.
// Only the coach's phone number can enter; after login it opens the coach panel (/coach).
import { Link, Navigate } from 'react-router-dom';
import { AuthCard, CodeStep, PhoneField } from '@/components/auth';
import { Button } from '@/components/ui';
import { demoAccounts } from '@/config/site';
import { useAuth } from '@/context/AuthContext';
import { useOtpLogin } from '@/hooks/auth/useOtpLogin';
import { isValidMobile } from '@/utils/digits';

export default function CoachLoginPage() {
  const { session } = useAuth();
  const login = useOtpLogin({ role: 'coach', redirectTo: '/coach' });

  if (session?.role === 'coach') return <Navigate to="/coach" replace />;

  function submitPhone(event) {
    event.preventDefault();
    if (!isValidMobile(login.phoneDigits)) {
      login.setErrors({ phone: 'شماره باید با ۰۹ شروع شود و ۱۱ رقم باشد.' });
      return;
    }
    login.requestCode();
  }

  return (
    <AuthCard
      title="ورود مربی"
      subtitle="پنل مدیریت سارا احمدی: شاگردها، برنامه‌ها، استودیو سه‌بعدی و چت"
      footer={
        <>
          شاگرد هستی؟{' '}
          <Link to="/login" className="text-lime">
            ورود شاگرد
          </Link>
        </>
      }
    >
      {login.step === 'form' ? (
        <form onSubmit={submitPhone} className="flex flex-col gap-3" noValidate>
          <PhoneField value={login.phone} onChange={login.setPhone} error={login.errors.phone} />
          <Button type="submit" disabled={login.busy} block>
            {login.busy ? 'در حال ارسال…' : 'دریافت کد ورود'}
          </Button>
          <p className="bg-ink text-mute rounded-xl p-3 text-center text-xs leading-6">
            نسخه نمایشی · مربی: <b dir="ltr">{demoAccounts.coachPhone}</b>
          </p>
        </form>
      ) : (
        <CodeStep login={login} onSubmit={() => login.verifyCode()} />
      )}
    </AuthCard>
  );
}
