// List of form-check reports (score circle, reps, issues, date).
import { EmptyState } from '@/components/ui';
import { clockTime, shortDate } from '@/utils/dates';
import { toPersianDigits } from '@/utils/digits';
import { scoreColor } from './formRules';

export function FormReportList({ reports, empty = 'هنوز گزارش بررسی فرمی ثبت نشده.' }) {
  if (!reports.length) return <EmptyState title={empty} />;

  return (
    <ul className="flex flex-col gap-2">
      {reports.map((report) => (
        <li
          key={report.id}
          className="bg-surface-raised/60 grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl p-3"
        >
          <span
            className="text-ink grid h-12 w-12 place-items-center rounded-full text-[15px] font-black"
            style={{ background: scoreColor(report.score) }}
          >
            {toPersianDigits(report.score)}
          </span>
          <div className="min-w-0">
            <b className="text-sm">{report.moveName}</b>
            <p className="text-mute text-xs">
              {report.unit === 'sec'
                ? `${toPersianDigits(report.reps)} ثانیه`
                : `${toPersianDigits(report.reps)} تکرار`}
              {report.target ? ` از ${toPersianDigits(report.target)}` : ''}
            </p>
            {report.issues.length > 0 && (
              <div className="mt-1 flex flex-wrap gap-1">
                {report.issues.map((issue) => (
                  <span
                    key={issue}
                    className="bg-danger/10 text-danger rounded-full px-2 py-0.5 text-[11px]"
                  >
                    {issue}
                  </span>
                ))}
              </div>
            )}
          </div>
          <span className="text-mute text-left text-[11px]">
            {shortDate(report.at)}
            <br />
            {clockTime(report.at)}
          </span>
        </li>
      ))}
    </ul>
  );
}
