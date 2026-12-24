// "پنل ورزشکار" teaser card with a fake workout list. Content: data/home.js (panelPreview)
import { Link } from 'react-router-dom';
import { Section, SectionTitle } from '@/components/ui';
import { panelPreview } from '@/data/home';

export function PanelPreview() {
  return (
    <Section>
      <div className="border-line/60 bg-surface-card grid items-center gap-8 rounded-[28px] border p-8 md:grid-cols-2">
        <div>
          <SectionTitle
            kicker={panelPreview.kicker}
            title={panelPreview.title}
            accent={panelPreview.accent}
            className="mb-4"
          />
          <p className="text-soft leading-8">{panelPreview.text}</p>
          <Link
            to={panelPreview.cta.to}
            className="bg-lime text-ink mt-6 inline-block rounded-full px-6 py-3 font-bold"
          >
            {panelPreview.cta.label}
          </Link>
        </div>

        <div className="bg-ink rounded-[22px] p-5">
          <p className="text-mute mb-3 text-sm">{panelPreview.workoutTitle}</p>
          {panelPreview.workout.map(([name, sets]) => (
            <div
              key={name}
              className="bg-surface-card mb-2 flex justify-between rounded-xl px-4 py-3 text-sm"
            >
              <b>{name}</b>
              <span className="text-mute">{sets}</span>
            </div>
          ))}
          <div className="bg-lime/10 text-lime mt-3 rounded-xl px-4 py-3 text-sm">
            {panelPreview.coachNote}
          </div>
        </div>
      </div>
    </Section>
  );
}
