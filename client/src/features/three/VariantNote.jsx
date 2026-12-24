// "تنظیم مربی برای تو: عمق ۸۵٪ · تمپو ۲ ثانیه پایین، ۱٫۲ بالا" box.
import { cn } from '@/utils/cn';
import { toPersianDigits } from '@/utils/digits';

export function VariantNote({ variant, showUp = true, className }) {
  if (!variant) return null;
  return (
    <div className={cn('bg-surface-card rounded-2xl p-3 text-[13px] leading-7', className)}>
      <b className="text-lime">تنظیم مربی برای تو:</b> عمق{' '}
      {toPersianDigits(Math.round(variant.depth * 100))}٪ · تمپو {toPersianDigits(variant.down)}{' '}
      ثانیه پایین
      {showUp && <>، {toPersianDigits(variant.up)} بالا</>}
      {variant.note && <p className="text-soft mt-1">{variant.note}</p>}
    </div>
  );
}
