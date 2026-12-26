// Body-mass index: kg / m², one decimal, with the Persian WHO category label.
// The client has the same helper in client/src/utils/bmi.js (keep the two in sync).
export const BMI_CATEGORIES = [
  { id: 'under', max: 18.5, label: 'کمبود وزن' },
  { id: 'normal', max: 25, label: 'نرمال' },
  { id: 'over', max: 30, label: 'اضافه وزن' },
  { id: 'obese', max: Infinity, label: 'چاقی' },
];

/** -> { value: 22.9, category: 'normal', label: 'نرمال' } or null when height/weight is missing. */
export function computeBmi(heightCm, weightKg) {
  const h = Number(heightCm) / 100;
  const w = Number(weightKg);
  if (!(h > 0.5) || !(w > 10)) return null;
  const value = Math.round((w / (h * h)) * 10) / 10;
  const category = BMI_CATEGORIES.find((c) => value < c.max);
  return { value, category: category.id, label: category.label };
}

/** Latest logged weight of an athlete (falls back to the start weight). */
export const currentWeight = (athlete) =>
  athlete?.weights?.at(-1)?.kg ?? athlete?.startWeight ?? null;
