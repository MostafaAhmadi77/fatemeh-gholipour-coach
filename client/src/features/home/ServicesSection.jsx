// Home: "هر چیزی که برای تغییر لازم داری" — the 6 service cards.
import { Section, SectionTitle } from '@/components/ui';
import { homeSectionTitles } from '@/data/home';
import { ServicesGrid } from '@/features/marketing/ServicesGrid';

export function ServicesSection() {
  return (
    <Section>
      <SectionTitle {...homeSectionTitles.services} />
      <ServicesGrid />
    </Section>
  );
}
