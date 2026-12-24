// "/login" — one login page for everyone. A two-part switch picks شاگرد or مربی
// (also settable by link: /login?role=coach). Athletes can go on to /signup.
import { Link, useSearchParams } from 'react-router-dom';
import { AuthCard } from '@/components/auth';
import { LoginForm } from '@/features/auth/LoginForm';
import { RoleSwitch } from '@/features/auth/RoleSwitch';

const COPY = {
  athlete: {
    subtitle: 'با شماره موبایل و رمز عبوری که موقع ثبت‌نام ساختی وارد شو.',
    quote: 'Strong is beautiful.',
  },
  coach: { subtitle: 'داشبورد مدیریت شاگردان، برنامه‌ها و نوبت‌ها.', quote: 'Lead with grace.' },
};

export default function LoginPage() {
  const [params, setParams] = useSearchParams();
  const role = params.get('role') === 'coach' ? 'coach' : 'athlete';
  const setRole = (next) => setParams(next === 'coach' ? { role: 'coach' } : {}, { replace: true });

  return (
    <AuthCard
      title="ورود"
      subtitle={COPY[role].subtitle}
      quote={COPY[role].quote}
      footer={
        role === 'athlete' && (
          <>
            حساب نداری؟{' '}
            <Link to="/signup" className="text-sage font-bold">
              ثبت‌نام کن
            </Link>
            <span className="text-line mx-2">|</span>
            رمزت را فراموش کردی؟ به مربی پیام بده تا رمز جدید برایت بگذارد.
          </>
        )
      }
    >
      <RoleSwitch value={role} onChange={setRole} />
      <div className="mt-6">
        {/* key resets the form fields when switching role */}
        <LoginForm key={role} role={role} />
      </div>
    </AuthCard>
  );
}
