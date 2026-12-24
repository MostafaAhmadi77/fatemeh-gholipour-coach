// Home: "پلنی که با هدفت جور است" — the 3 plan cards.
import { Section, SectionTitle } from '@/components/ui';
import { homeSectionTitles } from '@/data/home';
import { PlansGrid } from '@/features/marketing/PlansGrid';

export function PlansSection() {
  return (
    <Section>
      <SectionTitle {...homeSectionTitles.plans} />
      <PlansGrid />
    </Section>
  );
}
