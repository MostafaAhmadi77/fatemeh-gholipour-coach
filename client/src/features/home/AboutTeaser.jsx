// Short coach introduction on the home page, linking to /about.
import { LinkButton, Photo, SectionHeading } from '@/components/site';
import { coachPhotos } from '@/data/images';
import { coachIntro, coachPhilosophy } from '@/data/coach';

export function AboutTeaser() {
  return (
    <section className="bg-ink-deep py-20 text-white">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <Photo image={coachPhotos.teaser} className="aspect-[5/4]" label="فاطمه قلی‌پور" />
        <div>
          <SectionHeading
            dark
            eyebrow="Meet your coach"
            title={coachIntro.headline}
            text={coachIntro.lead}
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {coachPhilosophy.slice(0, 2).map((item) => (
              <li key={item.title} className="border-sage/60 border-r-2 pr-4">
                <b className="text-sage">{item.title}</b>
                <p className="text-mute mt-1 text-sm leading-7">{item.text}</p>
              </li>
            ))}
          </ul>
          <LinkButton to="/about" variant="gold" className="mt-8">
            آشنایی بیشتر با مربی
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
