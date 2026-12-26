// «ملاحظات و نکات پزشکی»: doctor note, lab findings, considerations, coach notes, disclaimer.
import { longDate } from '@/utils/dates';
import { PdfSection } from './PdfSection';

const STATUS_CLASS = { پایین: 'warn', بالا: 'danger' };

export function NotesSection({ index, doc }) {
  const health = doc.health ?? { labFindings: [], considerations: [], doctorNote: '' };
  return (
    <PdfSection index={index} title="ملاحظات و نکات پزشکی">
      {health.doctorNote ? (
        <div className="pdf-alert">
          <b>مشورت با پزشک:</b> {health.doctorNote}
        </div>
      ) : (
        <span />
      )}
      {health.labFindings.length > 0 && (
        <div className="pdf-card pdf-avoid">
          <h3>
            یافته‌های آزمایش
            {doc.tests.length > 0 &&
              ` (${doc.tests.map((t) => `${t.title} · ${longDate(t.date)}`).join('، ')})`}
          </h3>
          <table className="pdf-table">
            <tbody>
              {health.labFindings.map((f, i) => (
                <tr key={i}>
                  <td style={{ width: 120, fontWeight: 700 }}>{f.marker}</td>
                  <td style={{ width: 160 }}>
                    <span className="pdf-num">{f.value || '—'}</span>
                  </td>
                  <td style={{ width: 70 }}>
                    <span className={`pdf-pill ${STATUS_CLASS[f.status] ?? ''}`}>{f.status}</span>
                  </td>
                  <td className="pdf-muted">{f.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {(health.considerations.length > 0 || doc.coachNotes) && (
        <div className="pdf-card tint pdf-avoid">
          <ul className="pdf-list">
            {health.considerations.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
            {doc.coachNotes && <li>یادداشت مربی: {doc.coachNotes}</li>}
          </ul>
        </div>
      )}
      <p className="pdf-muted pdf-avoid">
        این برنامه برای همین شاگرد و بر اساس اطلاعات اعلام‌شده نوشته شده و جایگزین تشخیص یا درمان
        پزشکی نیست. در صورت درد، سرگیجه یا هر علامت غیرعادی تمرین را متوقف کن و با پزشک مشورت کن.
      </p>
    </PdfSection>
  );
}
