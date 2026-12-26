// «آنالیز بدنی»: the AI's photo-based body/posture analysis (only when photos were sent).
import { PdfSection } from './PdfSection';

const Block = ({ title, text }) =>
  text ? (
    <div className="pdf-card pdf-avoid">
      <h3>{title}</h3>
      <div>{text}</div>
    </div>
  ) : null;

export function AnalysisSection({ index, analysis }) {
  if (!analysis) return null;
  return (
    <PdfSection index={index} title="آنالیز بدنی و پاسچر">
      <div className="pdf-grid-2">
        <Block title="تیپ بدنی (برآورد)" text={analysis.bodyType} />
        <Block title="توزیع چربی" text={analysis.fatDistribution} />
      </div>
      {analysis.posture.length > 0 && (
        <div className="pdf-card tint pdf-avoid">
          <h3>نکات پاسچر</h3>
          {analysis.posture.map((p, i) => (
            <div key={i} style={{ marginBottom: 6 }}>
              <b>{p.issue}</b> {p.severity && <span className="pdf-pill warn">{p.severity}</span>}
              {p.evidence && <div className="pdf-muted">{p.evidence}</div>}
            </div>
          ))}
        </div>
      )}
      <div className="pdf-grid-2">
        <Block title="رشد عضلانی" text={analysis.muscleDevelopment} />
        <Block title="عدم تقارن" text={analysis.asymmetries.join(' · ')} />
      </div>
      {analysis.recommendations.length > 0 && (
        <div className="pdf-card pdf-avoid">
          <h3>توصیه‌ها</h3>
          <ul className="pdf-list">
            {analysis.recommendations.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>
      )}
      <p className="pdf-muted pdf-avoid">{analysis.disclaimer}</p>
    </PdfSection>
  );
}
