// One day of the comparison: coach vs assistant columns side by side (stacked on mobile), each
// exercise colored by its status, and that day's differences with reasons underneath.
import { cn } from '@/utils/cn';
import { toPersianDigits } from '@/utils/digits';
import { DiffItem } from './DiffItem';
import { ROW_STYLES } from './diffTypes';

const dose = (ex) => `${toPersianDigits(ex.sets)}×${toPersianDigits(ex.reps)}`;

function Column({ title, rows, side }) {
  const items = rows.filter((r) => r[side]);
  return (
    <div className="bg-ink/60 rounded-xl p-3">
      <p className="text-mute mb-1.5 text-[11px] font-bold">{title}</p>
      {items.length ? (
        <ol className="flex flex-col gap-1">
          {items.map((row, i) => (
            <li
              key={i}
              className={cn('flex justify-between gap-2 text-sm', ROW_STYLES[row.kind]?.[side])}
            >
              <span>{row[side].name}</span>
              <span className="shrink-0 text-xs opacity-80">{dose(row[side])}</span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="text-mute text-xs">این روز در این نسخه نیست</p>
      )}
    </div>
  );
}

export function CompareDay({ day, diffs }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-sm font-bold">{day.day}</h3>
      <div className="grid gap-2 md:grid-cols-2">
        <Column title="پیش‌نویس مربی" rows={day.rows} side="coach" />
        <Column title="برنامه دستیار" rows={day.rows} side="assistant" />
      </div>
      {diffs.length > 0 && (
        <ul className="flex flex-col gap-2">
          {diffs.map((d, i) => (
            <DiffItem key={i} diff={d} />
          ))}
        </ul>
      )}
    </section>
  );
}
