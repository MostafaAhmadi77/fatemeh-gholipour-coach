// Shared logic for both login pages (athlete and coach): ask for a code, count down for resend,
// verify the code and sign in. Each page only renders its own form around this hook.
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { authApi } from '@/services/api';
import { onlyDigits } from '@/utils/digits';

export function useOtpLogin({ role, redirectTo }) {
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const [step, setStep] = useState('form'); // 'form' | 'code'
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [resendIn, setResendIn] = useState(0);
  const [demoHint, setDemoHint] = useState();
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const phoneDigits = onlyDigits(phone);

  // resend countdown
  useEffect(() => {
    if (resendIn <= 0) return undefined;
    const timer = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendIn]);

  async function requestCode() {
    setBusy(true);
    try {
      const result = await authApi.requestOtp(phoneDigits);
      setDemoHint(result.demoHint);
      setResendIn(result.expiresIn);
      setCode('');
      setErrors({});
      setStep('code');
    } catch (error) {
      setErrors({ phone: error instanceof Error ? error.message : 'ارسال کد ناموفق بود' });
    } finally {
      setBusy(false);
    }
  }

  /** Returns the API result so the page can react to special cases (e.g. needsSignup). */
  async function verifyCode(signupData) {
    const digits = onlyDigits(code);
    if (digits.length < 5) {
      setErrors({ code: 'کد ۵ رقمی را کامل وارد کنید.' });
      return null;
    }
    setBusy(true);
    try {
      const result = await authApi.verifyOtp(phoneDigits, digits, signupData);
      if (result.needsSignup) return result;
      if (result.session.role !== role) {
        setErrors({
          code:
            role === 'coach'
              ? 'این شماره مربی نیست.'
              : 'این شماره مربی است؛ از صفحه «ورود مربی» وارد شو.',
        });
        return null;
      }
      signIn(result);
      navigate(redirectTo, { replace: true });
      return result;
    } catch (error) {
      setErrors({ code: error instanceof Error ? error.message : 'کد اشتباه است' });
      return null;
    } finally {
      setBusy(false);
    }
  }

  return {
    step,
    setStep,
    phone,
    setPhone,
    phoneDigits,
    code,
    setCode,
    resendIn,
    demoHint,
    errors,
    setErrors,
    busy,
    requestCode,
    verifyCode,
  };
}
