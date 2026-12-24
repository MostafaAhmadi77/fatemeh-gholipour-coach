// Read-only view of a nutrition plan's meals (athlete dashboard + coach athlete detail).
import { Icon } from '@/components/ui';
import { toPersianDigits } from '@/utils/digits';

export function MealList({ meals }) {
  return (
    <ol className="border-line relative flex flex-col gap-3 border-r pr-5">
      {meals.map((meal, index) => (
        <li key={index} className="bg-ink/60 relative rounded-2xl p-4">
          <span className="bg-sage ring-surface-card absolute -right-[27px] top-5 grid h-3.5 w-3.5 place-items-center rounded-full ring-4" />
          <div className="flex items-center justify-between">
            <b>{meal.name}</b>
            {meal.time && (
              <span className="text-mute flex items-center gap-1 text-xs">
                <Icon name="clock" className="h-3.5 w-3.5" /> {toPersianDigits(meal.time)}
              </span>
            )}
          </div>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {meal.items.map((item) => (
              <li key={item} className="bg-surface-raised text-soft rounded-full px-3 py-1 text-xs">
                {item}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
