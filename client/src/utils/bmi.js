// Body-mass index: kg / m², one decimal, with the Persian WHO category. Same rule as server/src/utils/bmi.js.
// `min`/`max` are also used to draw the BMI gauge (features/health/BmiGauge.jsx, PDF body section).
export const BMI_CATEGORIES = [
  { id: 'under', min: 0, max: 18.5, label: 'کمبود وزن', range: 'کمتر از ۱۸٫۵' },
  { id: 'normal', min: 18.5, max: 25, label: 'نرمال', range: '۱۸٫۵ تا ۲۴٫۹' },
  { id: 'over', min: 25, max: 30, label: 'اضافه وزن', range: '۲۵ تا ۲۹٫۹' },
  { id: 'obese', min: 30, max: Infinity, label: 'چاقی', range: '۳۰ و بیشتر' },
];

/** Band colors of the gauges (blue, sage, amber, coral). */
export const BMI_COLORS = {
  under: '#7FB3D5',
  normal: '#8CBB95',
  over: '#E9C46A',
  obese: '#E8877A',
};

/** Range shown on gauges. */
export const BMI_SCALE = { min: 15, max: 35 };

/** -> { value: 22.9, category: 'normal', label: 'نرمال' } or null when height/weight is missing. */
export function computeBmi(heightCm, weightKg) {
  const h = Number(heightCm) / 100;
  const w = Number(weightKg);
  if (!(h > 0.5) || !(w > 10)) return null;
  const value = Math.round((w / (h * h)) * 10) / 10;
  const category = BMI_CATEGORIES.find((c) => value < c.max);
  return { value, category: category.id, label: category.label };
}

/** 0–100 position of a BMI value on the gauge. */
export const bmiPercent = (value) =>
  Math.min(100, Math.max(0, ((value - BMI_SCALE.min) / (BMI_SCALE.max - BMI_SCALE.min)) * 100));
