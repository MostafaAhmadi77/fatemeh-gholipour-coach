// "/about" — story, credentials, timeline, philosophy. Content: data/about.js
import { CtaBanner, PageHero, Section, SectionTitle } from '@/components/ui';
import { aboutPage } from '@/data/about';

export default function AboutPage() {
  return (
    <>
      <PageHero {...aboutPage.hero} />

      <Section>
        <SectionTitle {...aboutPage.storyTitle} />
        <div className="text-soft max-w-3xl space-y-4 leading-8">
          {aboutPage.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section>
        <SectionTitle {...aboutPage.credentialsTitle} />
        <div className="grid gap-4 sm:grid-cols-2">
          {aboutPage.credentials.map(([title, text]) => (
            <div key={title} className="border-line/60 bg-surface-card rounded-[22px] border p-6">
              <span className="text-mute text-xs">{aboutPage.credentialBadge}</span>
              <h3 className="mt-1 font-bold">{title}</h3>
              <p className="text-mute text-sm">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionTitle {...aboutPage.timelineTitle} />
        <ol className="grid gap-4 sm:grid-cols-4">
          {aboutPage.timeline.map(([year, text]) => (
            <li key={year} className="border-lime border-t-2 pt-4">
              <b className="text-lime text-2xl font-black">{year}</b>
              <p className="mt-1">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionTitle {...aboutPage.philosophyTitle} />
        <div className="grid gap-4 md:grid-cols-3">
          {aboutPage.philosophy.map(([title, text]) => (
            <div key={title} className="border-line/60 bg-surface-card rounded-[22px] border p-6">
              <h3 className="text-lime text-lg font-bold">{title}</h3>
              <p className="text-mute mt-2 text-sm leading-7">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBanner {...aboutPage.cta} />
    </>
  );
}
