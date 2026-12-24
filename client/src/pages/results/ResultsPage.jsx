// "/results" — filterable before/after cards. Content: data/results.js
import { useState } from 'react';
import { CtaBanner, PageHero, Section, Tabs } from '@/components/ui';
import { resultFilters, results, resultsPage } from '@/data/results';
import { toPersianDigits } from '@/utils/digits';
import { ResultCard } from './ResultCard';

export default function ResultsPage() {
  const [filter, setFilter] = useState('all');
  const visible = results.filter((r) => filter === 'all' || r.goal === filter);

  return (
    <>
      <PageHero {...resultsPage.hero} />

      <Section>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Tabs value={filter} onChange={setFilter} items={resultFilters} />
          <span className="text-mute text-sm">{toPersianDigits(visible.length)} نتیجه</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((result) => (
            <ResultCard key={result.name} result={result} />
          ))}
        </div>
      </Section>

      <CtaBanner {...resultsPage.cta} />
    </>
  );
}
