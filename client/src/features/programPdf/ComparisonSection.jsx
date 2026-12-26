// «نیازسنجی و مقایسه با پیش‌نویس مربی» (assistant requests only): needs as a compact list, the verdict,
// and the differences as small tables grouped by day (each table kept on one page).
import { DIFF_TYPES, GENERAL_DAY, IMPORTANCE } from '@/features/assistant/diffTypes';
import { PdfSection } from './PdfSection';

function NeedsBlock({ needs }) {
  if (!needs?.length) return null;
  return (
    <div className="pdf-card tint pdf-avoid">
      <h3>نیازسنجی شاگرد</h3>
      <ul className="pdf-list">
        {needs.map((n, i) => (
          <li key={i}>
            <b>{n.need}</b>{' '}
            <span
              className={`pdf-pill ${n.priority === 'بالا' ? 'danger' : n.priority === 'متوسط' ? 'warn' : ''}`}
            >
              {n.priority}
            </span>
            {n.why && <span className="pdf-muted"> — {n.why}</span>}
            {n.action && <span> ↳ {n.action}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function VerdictBlock({ verdict }) {
  if (!verdict || (!verdict.summary && !verdict.gaps?.length)) return null;
  return (
    <div className="pdf-card pdf-avoid">
      <h3>جمع‌بندی پیش‌نویس مربی</h3>
      {verdict.summary && <div>{verdict.summary}</div>}
      {verdict.strengths?.length > 0 && (
        <div className="pdf-muted">نقاط قوت: {verdict.strengths.join(' · ')}</div>
      )}
      {verdict.gaps?.length > 0 && <div>کمبودها: {verdict.gaps.join(' · ')}</div>}
    </div>
  );
}

function DiffTable({ day, diffs }) {
  return (
    <div className="pdf-day pdf-avoid">
      <div className="pdf-day-head">
        <span className="pdf-day-name">{day}</span>
      </div>
      <table className="pdf-table pdf-diff-table">
        <thead>
          <tr>
            <th className="c-type">نوع</th>
            <th>مربی</th>
            <th>دستیار</th>
            <th>دلیل</th>
          </tr>
        </thead>
        <tbody>
          {diffs.map((d, i) => (
            <tr key={i}>
              <td className="c-type">
                <span className={`pdf-pill ${DIFF_TYPES[d.type]?.pdf ?? ''}`}>
                  {DIFF_TYPES[d.type]?.label ?? d.type}
                </span>
                {d.importance === 'high' && (
                  <div className="pdf-muted">{IMPORTANCE.high.label}</div>
                )}
              </td>
              <td>{d.coach || '—'}</td>
              <td>{d.assistant || '—'}</td>
              <td className="pdf-muted">{d.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ComparisonSection({ index, needs, comparison }) {
  const diffs = comparison?.hasDraft ? comparison.differences : [];
  if (!needs?.length && !diffs.length) return null;
  const days = [...new Set(diffs.map((d) => d.day))].sort(
    (a, b) => (a === GENERAL_DAY) - (b === GENERAL_DAY),
  );
  return (
    <PdfSection index={index} title="نیازسنجی و مقایسه با پیش‌نویس مربی">
      <NeedsBlock needs={needs} />
      <VerdictBlock verdict={comparison?.verdict} />
      {days.map((day) => (
        <DiffTable key={day} day={day} diffs={diffs.filter((d) => d.day === day)} />
      ))}
    </PdfSection>
  );
}
