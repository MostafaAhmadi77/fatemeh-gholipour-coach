// Horizontal BMI gauge (four colored bands + a marker) for the dark dashboard.
// The PDF has its own light version in features/programPdf/BodyProfileSection.jsx.
import { BMI_CATEGORIES, BMI_COLORS as BAND_COLORS, BMI_SCALE, bmiPercent } from '@/utils/bmi';
import { toPersianDigits } from '@/utils/digits';

export function BmiGauge({ bmi }) {
  if (!bmi) return <p className="text-mute text-xs">برای محاسبه BMI قد و وزن لازم است.</p>;
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline gap-2">
        <b className="text-2xl font-black">{toPersianDigits(bmi.value.toFixed(1))}</b>
        <span className="text-sm" style={{ color: BAND_COLORS[bmi.category] }}>
          {bmi.label}
        </span>
      </div>
      <div className="relative" dir="ltr">
        <div className="flex h-2.5 overflow-hidden rounded-full">
          {BMI_CATEGORIES.map((c) => (
            <span
              key={c.id}
              style={{
                background: BAND_COLORS[c.id],
                flexGrow: Math.min(c.max, BMI_SCALE.max) - Math.max(c.min, BMI_SCALE.min),
              }}
            />
          ))}
        </div>
        <span
          className="ring-ink absolute -top-1 w-1.5 -translate-x-1/2 rounded-full bg-white ring-2"
          style={{ left: `${bmiPercent(bmi.value)}%`, height: 18 }}
        />
      </div>
      <div className="text-mute flex justify-between text-[11px]">
        {BMI_CATEGORIES.map((c) => (
          <span key={c.id}>{c.label}</span>
        ))}
      </div>
    </div>
  );
}
