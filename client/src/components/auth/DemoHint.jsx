// Small box on login pages showing the demo account (tap to fill the form).
import { toPersianDigits } from '@/utils/digits';

export function DemoHint({ phone, password, onUse }) {
  return (
    <button
      type="button"
      onClick={onUse}
      className="border-line text-mute hover:border-sage/60 mt-6 w-full rounded-2xl border border-dashed p-3 text-right text-xs leading-6 transition"
    >
      <b className="text-sage">حساب نمایشی</b> · برای پر کردن فرم بزنید
      <br />
      موبایل <span dir="ltr">{phone}</span> · رمز <span dir="ltr">{toPersianDigits(password)}</span>
    </button>
  );
}
