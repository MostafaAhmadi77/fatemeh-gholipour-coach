// "/coach/login" — the coach's own login (phone + password). No sign-up here.
import { AuthCard, DemoHint, PasswordField, PhoneField } from '@/components/auth';
import { Button } from '@/components/ui';
import { demoAccounts } from '@/config/site';
import { usePasswordLogin } from '@/hooks/auth/usePasswordLogin';

export default function CoachLoginPage() {
  const login = usePasswordLogin({ role: 'coach', redirectTo: '/coach' });

  return (
    <AuthCard
      title="ورود مربی"
      subtitle="داشبورد مدیریت شاگردان، برنامه‌ها و نوبت‌ها."
      quote="Lead with grace."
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
          {login.busy ? 'در حال ورود…' : 'ورود به داشبورد'}
        </Button>
      </form>
      <DemoHint
        {...demoAccounts.coach}
        onUse={() => {
          login.setPhone(demoAccounts.coach.phone);
          login.setPassword(demoAccounts.coach.password);
        }}
      />
    </AuthCard>
  );
}
