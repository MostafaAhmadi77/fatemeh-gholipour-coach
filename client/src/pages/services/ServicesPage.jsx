// "/services" — six services, four steps, panel features. Content: data/services.js
import { CtaBanner, PageHero, Section, SectionTitle } from '@/components/ui';
import { panelFeatures, servicesPage } from '@/data/services';
import { ServicesGrid } from '@/features/marketing/ServicesGrid';
import { StepsGrid } from '@/features/marketing/StepsGrid';

export default function ServicesPage() {
  return (
    <>
      <PageHero {...servicesPage.hero} />

      <Section>
        <SectionTitle {...servicesPage.servicesTitle} />
        <ServicesGrid />
      </Section>

      <Section>
        <SectionTitle {...servicesPage.stepsTitle} />
        <StepsGrid />
      </Section>

      <Section>
        <SectionTitle {...servicesPage.panelTitle} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {panelFeatures.map(([title, text]) => (
            <div key={title} className="border-line/60 bg-surface-card rounded-[22px] border p-6">
              <h3 className="font-bold">{title}</h3>
              <p className="text-mute mt-2 text-sm leading-7">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBanner {...servicesPage.cta} />
    </>
  );
}
