// Shared logic for both login pages: phone + password, validation, sign in and redirect.
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { authApi } from '@/services/api';
import { isValidMobile, onlyDigits } from '@/utils/digits';

export function usePasswordLogin({ role, redirectTo }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useAuth();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event?.preventDefault();
    const next = {};
    if (!isValidMobile(phone)) next.phone = 'شماره باید با ۰۹ شروع شود و ۱۱ رقم باشد.';
    if (!password) next.password = 'رمز عبور را وارد کنید.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      const result = await authApi.login({ phone: onlyDigits(phone), password, role });
      signIn(result);
      navigate(location.state?.from ?? redirectTo, { replace: true });
    } catch (error) {
      setErrors({ form: error.message });
    } finally {
      setBusy(false);
    }
  }

  return { phone, setPhone, password, setPassword, errors, busy, submit };
}
