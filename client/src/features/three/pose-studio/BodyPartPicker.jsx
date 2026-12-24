// Body-part list (the same parts can be tapped directly on the 3D figure).
// Columns are ordered as the coach sees the figure from the front: its left side on her right.
import { cn } from '@/utils/cn';

const CENTER = [
  ['head', 'سر'],
  ['neck', 'گردن'],
  ['spine', 'تنه'],
  ['body', 'لگن / کل بدن'],
  ['place', 'جابه‌جایی روی زمین'],
];
const limb = (s) => [
  [`${s}Shoulder`, 'شانه و بازو'],
  [`${s}Elbow`, 'آرنج'],
  [`${s}Wrist`, 'مچ دست'],
  [`${s}Hip`, 'ران'],
  [`${s}Knee`, 'زانو'],
  [`${s}Ankle`, 'مچ پا'],
];
const COLUMNS = [
  ['سمت چپ بدن', limb('l')],
  ['وسط', CENTER],
  ['سمت راست بدن', limb('r')],
];

export function BodyPartPicker({ selected, onSelect }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {COLUMNS.map(([title, parts]) => (
        <div key={title} className="flex flex-col gap-1">
          <p className="text-mute text-center text-[11px]">{title}</p>
          {parts.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={selected === id}
              onClick={() => onSelect(id)}
              className={cn(
                'rounded-xl border px-1.5 py-1.5 text-[12px] transition',
                selected === id
                  ? 'border-sage bg-sage/15 text-sage font-bold'
                  : 'border-line bg-surface-raised hover:border-sage/60 text-white',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
