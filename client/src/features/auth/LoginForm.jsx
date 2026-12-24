// Phone + password form for one role ('athlete' or 'coach'), with the demo-account shortcut.
import { DemoHint, PasswordField, PhoneField } from '@/components/auth';
import { Button } from '@/components/ui';
import { demoAccounts } from '@/config/site';
import { usePasswordLogin } from '@/hooks/auth/usePasswordLogin';

const REDIRECT = { athlete: '/athlete', coach: '/coach' };
const SUBMIT_LABEL = { athlete: 'ورود به پنل', coach: 'ورود به داشبورد' };

export function LoginForm({ role }) {
  const login = usePasswordLogin({ role, redirectTo: REDIRECT[role] });
  const demo = demoAccounts[role];

  return (
    <>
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
          {login.busy ? 'در حال ورود…' : SUBMIT_LABEL[role]}
        </Button>
      </form>
      <DemoHint
        {...demo}
        onUse={() => {
          login.setPhone(demo.phone);
          login.setPassword(demo.password);
        }}
      />
    </>
  );
}
