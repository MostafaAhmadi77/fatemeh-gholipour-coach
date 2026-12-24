// "/plans" — monthly/quarterly toggle, plan cards, comparison table, FAQ.
import { useState } from 'react';
import { CtaBanner, PageHero, Section, SectionTitle, Tabs } from '@/components/ui';
import { plansPage } from '@/data/plans';
import { PlansGrid } from '@/features/marketing/PlansGrid';
import { FaqList } from './FaqList';
import { PlanComparisonTable } from './PlanComparisonTable';

export default function PlansPage() {
  const [billing, setBilling] = useState('monthly');

  return (
    <>
      <PageHero {...plansPage.hero} />

      <Section>
        <Tabs
          className="mb-8"
          value={billing}
          onChange={setBilling}
          items={plansPage.billingTabs}
        />
        <PlansGrid quarterly={billing === 'quarterly'} />
      </Section>

      <Section>
        <SectionTitle {...plansPage.comparisonTitle} />
        <PlanComparisonTable />
      </Section>

      <Section>
        <SectionTitle {...plansPage.faqTitle} />
        <FaqList />
      </Section>

      <CtaBanner {...plansPage.cta} />
    </>
  );
}
