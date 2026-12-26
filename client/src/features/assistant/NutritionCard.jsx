// The assistant's nutrition suggestion: calories + macros, meals, water, tips (read-only).
import { Card, CardTitle } from '@/components/ui';
import { MealList } from '@/features/nutrition/MealList';
import { toPersianDigits } from '@/utils/digits';

const MACROS = [
  ['calories', 'کالری', ''],
  ['protein', 'پروتئین', 'گرم'],
  ['carbs', 'کربوهیدرات', 'گرم'],
  ['fat', 'چربی', 'گرم'],
];

export function NutritionCard({ nutrition }) {
  if (!nutrition) return null;
  return (
    <Card className="flex flex-col gap-4">
      <CardTitle>پیشنهاد تغذیه</CardTitle>
      {nutrition.summary && <p className="text-soft text-sm leading-7">{nutrition.summary}</p>}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {MACROS.filter(([key]) => nutrition[key]).map(([key, label, unit]) => (
          <div key={key} className="bg-ink/60 rounded-2xl p-3 text-center">
            <b className="text-sage block text-lg">{toPersianDigits(nutrition[key])}</b>
            <span className="text-mute text-xs">
              {label} {unit}
            </span>
          </div>
        ))}
      </div>
      {nutrition.meals.length > 0 && <MealList meals={nutrition.meals} />}
      {nutrition.hydration && <p className="text-soft text-sm">💧 {nutrition.hydration}</p>}
      {nutrition.tips.length > 0 && (
        <ul className="text-soft list-disc ps-5 text-sm leading-7">
          {nutrition.tips.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
      )}
    </Card>
  );
}
