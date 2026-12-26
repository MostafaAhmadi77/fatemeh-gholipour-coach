// Cover header of the printable program: brand, athlete name, program title, date, coach, split.
import { site } from '@/config/site';
import { longDate } from '@/utils/dates';
import { toPersianDigits } from '@/utils/digits';

/** The FG mark with explicit size/color (html2canvas drops currentColor and unsized SVG images). */
const CoverMark = () => (
  <svg viewBox="60 110 480 250" width="50" height="26" aria-hidden="true">
    <g fill="none" stroke="#B9D8BF" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round">
      <line x1="110" y1="170" x2="110" y2="300" />
      <line x1="152" y1="195" x2="152" y2="275" />
      <path d="M152,235 H300" />
      <path d="M240,300 V208 Q240,170 278,170 H340" />
      <path d="M494.0,190.8 A66,66 0 1 0 511,235 H453" />
    </g>
  </svg>
);

export function DocCover({ doc }) {
  const { program } = doc;
  return (
    <>
      <header className="pdf-cover pdf-avoid">
        <span
          className="pdf-cover-orb"
          style={{
            width: 260,
            height: 260,
            left: -80,
            top: -120,
            background: 'rgba(140,187,149,.13)',
          }}
        />
        <span
          className="pdf-cover-orb"
          style={{
            width: 150,
            height: 150,
            left: 120,
            bottom: -90,
            background: 'rgba(43,132,96,.35)',
          }}
        />
        <div className="pdf-cover-top">
          <div className="pdf-cover-brand">
            <CoverMark />
            <span>
              {site.coachName} · {site.title}
            </span>
          </div>
          <span className="pdf-latin pdf-cover-kicker">Personal Program</span>
        </div>
        <h1>برنامه اختصاصی {doc.athleteName}</h1>
        {program?.title && <p className="pdf-cover-title">{program.title}</p>}
        <div className="pdf-cover-meta">
          <span className="pdf-chip">تاریخ: {longDate(doc.date)}</span>
          <span className="pdf-chip">مربی: {doc.coachName}</span>
          {program?.weeks && (
            <span className="pdf-chip">مدت: {toPersianDigits(program.weeks)} هفته</span>
          )}
          {program?.days?.length > 0 && (
            <span className="pdf-chip">{toPersianDigits(program.days.length)} جلسه در هفته</span>
          )}
        </div>
      </header>
      {program?.summary && <p className="pdf-summary">{program.summary}</p>}
    </>
  );
}
