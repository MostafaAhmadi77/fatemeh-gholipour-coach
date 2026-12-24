// "۱٫۹ میلیون تومان" (prices are stored in thousands of tomans). `per` adds "/ ماهانه" etc.
import { formatPrice } from '@/utils/formatPrice';
import { cn } from '@/utils/cn';

export function PriceTag({ value, per, className }) {
  return (
    <span className={cn('inline-flex items-baseline gap-1', className)}>
      <b className="text-lg font-black">{formatPrice(value)}</b>
      <span className="text-xs opacity-70">تومان{per ? ` / ${per}` : ''}</span>
    </span>
  );
}
