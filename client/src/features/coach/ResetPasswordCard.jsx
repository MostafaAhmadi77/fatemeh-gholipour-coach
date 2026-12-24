// Coach sets a new password for an athlete who forgot theirs (no SMS needed).
import { useState } from 'react';
import { PasswordField } from '@/components/auth';
import { Button, Card, CardTitle } from '@/components/ui';
import { useToast } from '@/context/ToastContext';
import { useResetAthletePassword } from '@/hooks/api/useAthletes';

export function ResetPasswordCard({ athlete }) {
  const toast = useToast();
  const reset = useResetAthletePassword(athlete.id);
  const [password, setPassword] = useState('');
  const [error, setError] = useState();

  async function submit(event) {
    event.preventDefault();
    if (password.length < 6) return setError('حداقل ۶ کاراکتر');
    setError(undefined);
    try {
      await reset.mutateAsync(password);
      setPassword('');
      toast(`رمز جدید ${athlete.name} ذخیره شد؛ آن را برایش بفرست.`);
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <Card>
      <CardTitle className="mb-1">بازنشانی رمز عبور</CardTitle>
      <p className="text-mute mb-3 text-xs">
        اگر شاگرد رمزش را فراموش کرده، رمز تازه بگذار و به او اطلاع بده.
      </p>
      <form onSubmit={submit} className="flex flex-col gap-3">
        <PasswordField
          label="رمز جدید"
          value={password}
          onChange={setPassword}
          error={error}
          autoComplete="new-password"
        />
        <Button
          type="submit"
          size="sm"
          variant="outline"
          className="self-start"
          disabled={reset.isPending}
        >
          ثبت رمز جدید
        </Button>
      </form>
    </Card>
  );
}
