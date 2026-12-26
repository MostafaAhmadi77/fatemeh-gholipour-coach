// The printable A4 program (cover, body profile, needs + comparison, analysis, training, nutrition, notes, footer).
// `doc` comes from buildDocument.js. Section numbers follow the sections actually shown.
import { site } from '@/config/site';
import { AnalysisSection } from './AnalysisSection';
import { BodyProfileSection } from './BodyProfileSection';
import { ComparisonSection } from './ComparisonSection';
import { DocCover } from './DocCover';
import { NotesSection } from './NotesSection';
import { NutritionSection } from './NutritionSection';
import { TrainingSection } from './TrainingSection';
import './programPdf.css';

export function ProgramDocument({ doc, docRef }) {
  const hasBody = Boolean(doc.body?.heightCm || doc.body?.weightKg);
  const sections = [
    hasBody && ((i) => <BodyProfileSection key="body" index={i} body={doc.body} />),
    (doc.needs?.length || doc.comparison?.differences?.length) &&
      ((i) => (
        <ComparisonSection key="compare" index={i} needs={doc.needs} comparison={doc.comparison} />
      )),
    doc.analysis && ((i) => <AnalysisSection key="analysis" index={i} analysis={doc.analysis} />),
    doc.program?.days?.length &&
      ((i) => <TrainingSection key="training" index={i} program={doc.program} />),
    doc.nutrition &&
      ((i) => <NutritionSection key="nutrition" index={i} nutrition={doc.nutrition} />),
    (i) => <NotesSection key="notes" index={i} doc={doc} />,
  ].filter(Boolean);

  return (
    <article ref={docRef} className="pdf-doc" lang="fa">
      <DocCover doc={doc} />
      {sections.map((render, i) => render(i + 1))}
      <footer className="pdf-footer pdf-avoid">
        <div>
          <b>{site.coachName}</b>
          <div>
            {site.title} · {site.city}
          </div>
        </div>
        <div style={{ textAlign: 'left' }}>
          <div className="pdf-latin" style={{ fontSize: 13, color: '#fff' }}>
            {site.coachNameLatin}
          </div>
          <div dir="ltr">{site.instagram}</div>
        </div>
      </footer>
    </article>
  );
}
