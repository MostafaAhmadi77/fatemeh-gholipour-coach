// «پروفایل بدنی»: height, weight, BMI tiles + a colored BMI gauge with a marker and category ranges.
import { BMI_CATEGORIES, BMI_COLORS, BMI_SCALE, bmiPercent } from '@/utils/bmi';
import { toPersianDigits } from '@/utils/digits';
import { PdfSection } from './PdfSection';

const fmt = (n, digits = 0) => (n ? toPersianDigits(Number(n).toFixed(digits)) : '—');
const bandWidth = (c) => Math.min(c.max, BMI_SCALE.max) - Math.max(c.min, BMI_SCALE.min);

function Gauge({ bmi }) {
  return (
    <div className="pdf-gauge" dir="ltr">
      <div className="pdf-gauge-bar">
        {BMI_CATEGORIES.map((c) => (
          <span key={c.id} style={{ flexGrow: bandWidth(c), background: BMI_COLORS[c.id] }} />
        ))}
      </div>
      <div className="pdf-gauge-marker" style={{ left: `${bmiPercent(bmi.value)}%` }}>
        <span className="bubble">{toPersianDigits(bmi.value.toFixed(1))}</span>
        <div className="stem" />
      </div>
      <div className="pdf-gauge-labels">
        {BMI_CATEGORIES.map((c) => (
          <div key={c.id} style={{ flexGrow: bandWidth(c), flexBasis: 0 }} dir="rtl">
            <b style={{ color: c.id === bmi.category ? '#0a2328' : undefined }}>{c.label}</b>
            <br />
            {c.range}
          </div>
        ))}
      </div>
    </div>
  );
}

export function BodyProfileSection({ index, body }) {
  if (!body?.heightCm && !body?.weightKg) return null;
  const { bmi } = body;
  return (
    <PdfSection index={index} title="پروفایل بدنی">
      <div className="pdf-card">
        <div className="pdf-grid-3">
          <div className="pdf-stat">
            <b>{fmt(body.heightCm)}</b>
            <span>قد (سانتی‌متر)</span>
          </div>
          <div className="pdf-stat">
            <b>{fmt(body.weightKg, body.weightKg % 1 ? 1 : 0)}</b>
            <span>وزن (کیلوگرم)</span>
          </div>
          <div
            className="pdf-stat"
            style={bmi ? { background: BMI_COLORS[bmi.category] + '33' } : undefined}
          >
            <b>{bmi ? toPersianDigits(bmi.value.toFixed(1)) : '—'}</b>
            <span>BMI · {bmi?.label ?? 'نامشخص'}</span>
          </div>
        </div>
        {bmi && <Gauge bmi={bmi} />}
        <p className="pdf-muted" style={{ margin: '8px 0 0' }}>
          شاخص توده بدنی = وزن (کیلوگرم) ÷ مجذور قد (متر). BMI ترکیب بدن (عضله و چربی) را نشان
          نمی‌دهد و فقط یک شاخص کلی است.
        </p>
      </div>
    </PdfSection>
  );
}
