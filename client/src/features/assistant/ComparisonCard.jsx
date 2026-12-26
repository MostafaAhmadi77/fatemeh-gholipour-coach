// «مقایسه با پیش‌نویس شما»: legend, per-day side-by-side + differences, then whole-program differences
// (new sections like warm-up, correctives, progression). Shows when the AI comparison is still running.
import { Card, CardTitle } from '@/components/ui';
import { cn } from '@/utils/cn';
import { toPersianDigits } from '@/utils/digits';
import { CompareDay } from './CompareDay';
import { DiffItem } from './DiffItem';
import { DIFF_TYPES, GENERAL_DAY, SOURCE_LABELS } from './diffTypes';

export function ComparisonCard({ comparison, comparing }) {
  if (!comparison?.hasDraft) return null;
  const { days, differences } = comparison;
  const general = differences.filter((d) => !days.some((day) => day.day === d.day));
  const high = differences.filter((d) => d.importance === 'high').length;
  const usedTypes = Object.keys(DIFF_TYPES).filter((t) => differences.some((d) => d.type === t));

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <CardTitle className="flex-1">مقایسه با پیش‌نویس شما</CardTitle>
        <span className="text-mute text-[11px]">
          {toPersianDigits(differences.length)} تفاوت · {toPersianDigits(high)} مهم ·{' '}
          {comparing ? 'در حال مقایسه دقیق…' : SOURCE_LABELS[comparison.source]}
        </span>
      </div>
      {comparison.error && (
        <p className="bg-warn/10 text-warn rounded-xl px-3 py-2 text-xs leading-6">
          مقایسه هوشمند انجام نشد ({comparison.error})؛ تفاوت‌ها بر اساس نام حرکات است.
        </p>
      )}
      {usedTypes.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {usedTypes.map((t) => (
            <span
              key={t}
              className={cn('rounded-full px-2 py-0.5 text-[11px] font-bold', DIFF_TYPES[t].chip)}
            >
              {DIFF_TYPES[t].label}
            </span>
          ))}
        </div>
      )}
      {!differences.length && (
        <p className="text-soft text-sm">برنامه دستیار با پیش‌نویس شما تفاوتی ندارد.</p>
      )}
      {days.map((day) => (
        <CompareDay key={day.day} day={day} diffs={differences.filter((d) => d.day === day.day)} />
      ))}
      {general.length > 0 && (
        <section className="flex flex-col gap-2">
          <h3 className="text-sm font-bold">{GENERAL_DAY}</h3>
          <ul className="flex flex-col gap-2">
            {general.map((d, i) => (
              <DiffItem key={i} diff={d} />
            ))}
          </ul>
        </section>
      )}
    </Card>
  );
}
