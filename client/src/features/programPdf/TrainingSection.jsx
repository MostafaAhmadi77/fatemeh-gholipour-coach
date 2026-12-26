// «برنامه تمرینی»: warm-up, one card + table per training day, correctives, weekly progression, cool-down.
import { toPersianDigits } from '@/utils/digits';
import { PdfSection } from './PdfSection';

const fa = (v) => (v || v === 0 ? toPersianDigits(v) : '—');
const rest = (sec) => (sec ? `${fa(sec)} ثانیه` : '—');

function ItemCard({ title, items }) {
  if (!items?.length) return null;
  return (
    <div className="pdf-card tint pdf-avoid">
      <h3>{title}</h3>
      <ul className="pdf-list">
        {items.map((item, i) => (
          <li key={i}>
            <b>{item.name}</b>{' '}
            {item.dose && <span className="pdf-pill">{toPersianDigits(item.dose)}</span>}
            {item.note && <span className="pdf-muted"> — {item.note}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DayCard({ day }) {
  return (
    <div className="pdf-day pdf-avoid">
      <div className="pdf-day-head">
        <span className="pdf-day-name">{day.day}</span>
        {day.focus && <span className="pdf-day-focus">{day.focus}</span>}
      </div>
      <table className="pdf-table">
        <thead>
          <tr>
            <th className="c-num">#</th>
            <th>حرکت</th>
            <th className="c-dose">ست × تکرار</th>
            <th className="c-rest">استراحت</th>
            <th className="c-tempo">تمپو</th>
          </tr>
        </thead>
        <tbody>
          {day.exercises.map((ex, i) => (
            <tr key={i}>
              <td className="c-num">{fa(i + 1)}</td>
              <td>
                {ex.name}
                {ex.note && <span className="pdf-ex-note">{ex.note}</span>}
              </td>
              <td className="c-dose">
                {fa(ex.sets)} × {fa(ex.reps)}
              </td>
              <td className="c-rest">{rest(ex.restSec)}</td>
              <td className="c-tempo">
                <span className="pdf-num">{ex.tempo ? fa(ex.tempo) : '—'}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TrainingSection({ index, program }) {
  if (!program?.days?.length) return null;
  return (
    <PdfSection index={index} title="برنامه تمرینی">
      {program.split ? (
        <p className="pdf-muted" style={{ margin: '0 0 8px' }}>
          تقسیم‌بندی: {program.split}
        </p>
      ) : (
        <span />
      )}
      <ItemCard title="گرم کردن" items={program.warmup} />
      {program.days.map((day, i) => (
        <DayCard key={i} day={day} />
      ))}
      <ItemCard title="حرکات اصلاحی" items={program.correctives} />
      {program.progression?.length > 0 && (
        <div className="pdf-card pdf-avoid">
          <h3>اضافه‌بار هفته‌به‌هفته</h3>
          {program.progression.map((p, i) => (
            <div key={i} className="pdf-week">
              <b>هفته {toPersianDigits(p.week)}</b>
              <span>{p.text}</span>
            </div>
          ))}
        </div>
      )}
      {program.cooldown && (
        <div className="pdf-card tint pdf-avoid">
          <h3>سرد کردن</h3>
          <div>{program.cooldown}</div>
        </div>
      )}
    </PdfSection>
  );
}
