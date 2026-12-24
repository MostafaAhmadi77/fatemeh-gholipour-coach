// Short "about me" block with tags. Content: data/home.js (aboutPreview)
import { Section, SectionTitle } from '@/components/ui';
import { aboutPreview } from '@/data/home';

export function AboutPreview() {
  return (
    <Section>
      <SectionTitle
        kicker={aboutPreview.kicker}
        title={aboutPreview.title}
        accent={aboutPreview.accent}
        tail={aboutPreview.tail}
      />
      <p className="text-soft max-w-3xl leading-8">{aboutPreview.text}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {aboutPreview.tags.map((tag) => (
          <span key={tag} className="border-line rounded-full border px-4 py-1.5 text-sm">
            {tag}
          </span>
        ))}
      </div>
    </Section>
  );
}
