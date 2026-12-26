// «برنامه تغذیه»: calories + macro tiles, a macro-share bar (by calories), meal cards, water, tips.
import { toPersianDigits } from '@/utils/digits';
import { PdfSection } from './PdfSection';

const MACROS = [
  { key: 'protein', label: 'پروتئین', kcal: 4, color: '#2B8460' },
  { key: 'carbs', label: 'کربوهیدرات', kcal: 4, color: '#8CBB95' },
  { key: 'fat', label: 'چربی', kcal: 9, color: '#E9C46A' },
];

function MacroBar({ nutrition }) {
  const parts = MACROS.filter((m) => nutrition[m.key]).map((m) => ({
    ...m,
    kcal: nutrition[m.key] * m.kcal,
  }));
  const total = parts.reduce((s, p) => s + p.kcal, 0);
  if (parts.length < 2 || !total) return null;
  return (
    <>
      <div className="pdf-macro-bar">
        {parts.map((p) => (
          <span key={p.key} style={{ flexGrow: p.kcal, background: p.color }} />
        ))}
      </div>
      <div className="pdf-legend">
        {parts.map((p) => (
          <span key={p.key}>
            <i style={{ background: p.color }} />
            {p.label} {toPersianDigits(Math.round((p.kcal / total) * 100))}٪
          </span>
        ))}
      </div>
    </>
  );
}

export function NutritionSection({ index, nutrition }) {
  if (!nutrition) return null;
  const tiles = [
    ['calories', 'کالری روزانه'],
    ...MACROS.map((m) => [m.key, `${m.label} (گرم)`]),
  ].filter(([key]) => nutrition[key]);
  return (
    <PdfSection index={index} title="برنامه تغذیه">
      <div className="pdf-card">
        {nutrition.summary && <p style={{ margin: '0 0 10px' }}>{nutrition.summary}</p>}
        <div
          style={{ display: 'grid', gridTemplateColumns: `repeat(${tiles.length}, 1fr)`, gap: 10 }}
        >
          {tiles.map(([key, label]) => (
            <div key={key} className="pdf-stat">
              <b>{toPersianDigits(nutrition[key])}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <MacroBar nutrition={nutrition} />
      </div>
      {nutrition.meals.length > 0 && (
        <div className="pdf-grid-2">
          {nutrition.meals.map((meal, i) => (
            <div key={i} className="pdf-meal pdf-avoid">
              <div className="pdf-meal-head">
                <span>{meal.name}</span>
                {meal.time && <span className="pdf-muted">{toPersianDigits(meal.time)}</span>}
              </div>
              <ul className="pdf-list">
                {meal.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {(nutrition.hydration || nutrition.tips.length > 0) && (
        <div className="pdf-card tint pdf-avoid">
          {nutrition.hydration && (
            <div>
              <b>آب:</b> {nutrition.hydration}
            </div>
          )}
          {nutrition.tips.length > 0 && (
            <ul className="pdf-list">
              {nutrition.tips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </PdfSection>
  );
}
