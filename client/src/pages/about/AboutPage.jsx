// "/about" — معرفی مربی: story, stats, credentials, philosophy and a gallery (placeholders).
import { ArtPanel, BookingCta, PageIntro, SectionHeading } from '@/components/site';
import { Icon } from '@/components/ui';
import {
  coachCredentials,
  coachGallery,
  coachIntro,
  coachPhilosophy,
  coachStats,
} from '@/data/coach';
import { toPersianDigits } from '@/utils/digits';

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow={coachIntro.kicker} title={coachIntro.headline} text={coachIntro.lead} />

      <section className="container-site grid items-start gap-12 py-20 lg:grid-cols-[.9fr_1.1fr]">
        <ArtPanel
          tone="espresso"
          className="aspect-[4/5] lg:sticky lg:top-28"
          label="فاطمه قلی‌پور"
        />
        <div>
          <SectionHeading eyebrow="My story" title="داستان من" />
          {coachIntro.story.map((paragraph) => (
            <p key={paragraph.slice(0, 20)} className="text-cocoa mt-5 leading-9">
              {paragraph}
            </p>
          ))}

          <dl className="mt-10 grid grid-cols-2 gap-4">
            {coachStats.map((stat) => (
              <div key={stat.label} className="bg-cream rounded-[22px] p-5">
                <dd className="text-espresso text-3xl font-black">{stat.value}</dd>
                <dt className="text-taupe mt-1 text-sm">{stat.label}</dt>
              </div>
            ))}
          </dl>

          <h3 className="text-espresso mt-14 text-xl font-black">مدارک و دوره‌ها</h3>
          <ol className="border-sand mt-5 border-r">
            {coachCredentials.map((item) => (
              <li key={item.title} className="relative pb-6 pr-6 last:pb-0">
                <span className="border-ivory bg-gold-deep absolute -right-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2" />
                <span className="text-gold-deep text-xs">{item.year}</span>
                <p className="text-espresso font-bold">{item.title}</p>
                <p className="text-taupe text-sm">{item.by}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink text-ivory py-20">
        <div className="container-site">
          <SectionHeading dark eyebrow="Philosophy" title="فلسفه تمرین من" align="center" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {coachPhilosophy.map((item, index) => (
              <div
                key={item.title}
                className="border-line bg-surface-card rounded-[24px] border p-6"
              >
                <span className="font-display text-gold text-3xl italic">
                  {toPersianDigits(index + 1)}
                </span>
                <h3 className="mt-3 font-black">{item.title}</h3>
                <p className="text-mute mt-2 text-sm leading-7">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-20">
        <SectionHeading
          eyebrow="Gallery"
          title="لحظه‌هایی از کار"
          text="تصاویر نمونه‌اند؛ عکس‌های واقعی به‌زودی."
        />
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
          {coachGallery.map((item, index) => (
            <ArtPanel
              key={item.caption}
              tone={item.tone}
              label={item.caption}
              className={
                index % 3 === 1 ? 'aspect-[3/4] md:row-span-2 md:aspect-auto' : 'aspect-[4/3]'
              }
            />
          ))}
        </div>
        <p className="text-taupe mt-6 flex items-center gap-2 text-sm">
          <Icon name="camera" className="h-4 w-4" /> برای عکس‌های بیشتر اینستاگرام را دنبال کنید.
        </p>
      </section>

      <BookingCta />
    </>
  );
}
