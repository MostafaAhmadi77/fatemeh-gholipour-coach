// Student quotes. Content: data/testimonials.js
import { Section, SectionTitle } from '@/components/ui';
import { homeSectionTitles } from '@/data/home';
import { testimonials } from '@/data/testimonials';

export function Testimonials() {
  return (
    <Section>
      <SectionTitle {...homeSectionTitles.testimonials} />
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((item) => (
          <figure
            key={item.name}
            className="border-line/60 bg-surface-card rounded-[22px] border p-6"
          >
            <blockquote className="leading-8">«{item.text}»</blockquote>
            <figcaption className="text-mute mt-4 text-sm">
              <b className="text-white">{item.name}</b> · {item.goal}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
