// Step 2 of both login pages: enter the 5-digit code, resend it, or go back to change the number.
import { Button } from '@/components/ui';
import { toPersianDigits } from '@/utils/digits';
import { OtpInput } from './OtpInput';

export function CodeStep({ login, onSubmit }) {
  const {
    phoneDigits,
    code,
    setCode,
    errors,
    setErrors,
    demoHint,
    busy,
    resendIn,
    setStep,
    requestCode,
  } = login;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="flex flex-col gap-4"
    >
      <p className="text-soft text-center text-sm">
        کد ۵ رقمی ارسال‌شده به <b dir="ltr">{toPersianDigits(phoneDigits)}</b> را وارد کن
      </p>
      <OtpInput
        value={code}
        onChange={(next) => {
          setCode(next);
          setErrors({});
        }}
      />
      {errors.code && <p className="text-danger text-center text-xs">{errors.code}</p>}
      {demoHint && <p className="text-mute text-center text-xs">{demoHint}</p>}
      <Button type="submit" disabled={busy} block>
        {busy ? 'در حال ورود…' : 'تأیید و ورود'}
      </Button>
      <div className="flex justify-between text-xs">
        <button
          type="button"
          className="text-mute hover:text-white"
          onClick={() => setStep('form')}
        >
          تغییر شماره
        </button>
        <button
          type="button"
          disabled={resendIn > 0}
          className="text-lime disabled:text-mute"
          onClick={requestCode}
        >
          {resendIn > 0 ? `ارسال دوباره تا ${toPersianDigits(resendIn)} ثانیه` : 'ارسال دوباره کد'}
        </button>
      </div>
    </form>
  );
}
