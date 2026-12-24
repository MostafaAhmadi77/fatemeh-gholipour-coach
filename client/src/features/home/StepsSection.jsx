// Home: "چهار قدم تا شروع" — the 4 collaboration steps.
import { Section, SectionTitle } from '@/components/ui';
import { homeSectionTitles } from '@/data/home';
import { StepsGrid } from '@/features/marketing/StepsGrid';

export function StepsSection() {
  return (
    <Section>
      <SectionTitle {...homeSectionTitles.steps} />
      <StepsGrid />
    </Section>
  );
}
