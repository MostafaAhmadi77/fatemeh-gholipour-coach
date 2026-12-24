// "/login" — athlete login with phone + password. New athletes go to /signup.
import { Link } from 'react-router-dom';
import { AuthCard, DemoHint, PasswordField, PhoneField } from '@/components/auth';
import { Button } from '@/components/ui';
import { demoAccounts } from '@/config/site';
import { usePasswordLogin } from '@/hooks/auth/usePasswordLogin';

export default function AthleteLoginPage() {
  const login = usePasswordLogin({ role: 'athlete', redirectTo: '/athlete' });

  return (
    <AuthCard
      title="ورود شاگردان"
      subtitle="با شماره موبایل و رمز عبوری که موقع ثبت‌نام ساختی وارد شو."
      footer={
        <>
          حساب نداری؟{' '}
          <Link to="/signup" className="text-gold font-bold">
            ثبت‌نام کن
          </Link>
          <span className="text-line mx-2">|</span>
          رمزت را فراموش کردی؟ به مربی پیام بده تا رمز جدید برایت بگذارد.
        </>
      }
    >
      <form onSubmit={login.submit} className="flex flex-col gap-4" noValidate>
        <PhoneField value={login.phone} onChange={login.setPhone} error={login.errors.phone} />
        <PasswordField
          value={login.password}
          onChange={login.setPassword}
          error={login.errors.password}
        />
        {login.errors.form && (
          <p className="bg-danger/10 text-danger rounded-xl p-3 text-sm">{login.errors.form}</p>
        )}
        <Button type="submit" size="lg" block disabled={login.busy}>
          {login.busy ? 'در حال ورود…' : 'ورود به پنل'}
        </Button>
      </form>
      <DemoHint
        {...demoAccounts.athlete}
        onUse={() => {
          login.setPhone(demoAccounts.athlete.phone);
          login.setPassword(demoAccounts.athlete.password);
        }}
      />
    </AuthCard>
  );
}
