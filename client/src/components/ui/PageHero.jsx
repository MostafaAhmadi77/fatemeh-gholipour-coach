// Top banner of every inner public page (about, services, plans, results, contact).
import { Section } from './Section';
import { SectionTitle } from './SectionTitle';

export function PageHero({ kicker, title, accent, tail, text }) {
  return (
    <div className="border-line/60 relative overflow-hidden border-b bg-[radial-gradient(ellipse_at_80%_0%,rgba(198,240,34,.12),transparent_55%)]">
      <Section className="py-20">
        <SectionTitle kicker={kicker} title={title} accent={accent} tail={tail} className="mb-4" />
        {text && <p className="text-soft max-w-2xl leading-8">{text}</p>}
      </Section>
    </div>
  );
}
