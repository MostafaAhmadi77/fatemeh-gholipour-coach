// Featured program types on the home page.
import { LinkButton, SectionHeading } from '@/components/site';
import { ProgramCard } from '@/features/catalog/ProgramCard';
import { useCatalog } from '@/hooks/api/useCatalog';

export function ProgramsTeaser() {
  const { programTypes } = useCatalog();
  const featured = programTypes.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="container-site py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Programs"
          title="برنامه‌ای برای هدف تو"
          text="هر برنامه بعد از ارزیابی، مخصوص بدن و زندگی تو نوشته می‌شود."
        />
        <LinkButton to="/programs" variant="outline">
          همه برنامه‌ها
        </LinkButton>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {featured.map((program) => (
          <ProgramCard key={program.id} program={program} />
        ))}
      </div>
    </section>
  );
}
