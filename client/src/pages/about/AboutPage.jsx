// "/about" — معرفی مربی: story, stats, credentials, philosophy and a gallery (placeholders).
import { BookingCta, PageIntro, Photo, SectionHeading } from '@/components/site';
import { coachPhotos } from '@/data/images';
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
        <Photo
          image={coachPhotos.about}
          className="aspect-[4/5] lg:sticky lg:top-28"
          label="فاطمه قلی‌پور"
          eager
        />
        <div>
          <SectionHeading eyebrow="My story" title="داستان من" />
          {coachIntro.story.map((paragraph) => (
            <p key={paragraph.slice(0, 20)} className="text-soft mt-5 leading-9">
              {paragraph}
            </p>
          ))}

          <dl className="mt-10 grid grid-cols-2 gap-4">
            {coachStats.map((stat) => (
              <div key={stat.label} className="bg-surface-raised rounded-[22px] p-5">
                <dd className="text-3xl font-black text-white">{stat.value}</dd>
                <dt className="text-mute mt-1 text-sm">{stat.label}</dt>
              </div>
            ))}
          </dl>

          <h3 className="mt-14 text-xl font-black text-white">مدارک و دوره‌ها</h3>
          <ol className="border-line mt-5 border-r">
            {coachCredentials.map((item) => (
              <li key={item.title} className="relative pb-6 pr-6 last:pb-0">
                <span className="border-ink bg-sage absolute -right-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2" />
                <span className="text-sage text-xs">{item.year}</span>
                <p className="font-bold text-white">{item.title}</p>
                <p className="text-mute text-sm">{item.by}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink-deep py-20 text-white">
        <div className="container-site">
          <SectionHeading dark eyebrow="Philosophy" title="فلسفه تمرین من" align="center" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {coachPhilosophy.map((item, index) => (
              <div
                key={item.title}
                className="border-line bg-surface-card rounded-[24px] border p-6"
              >
                <span className="font-display text-sage text-3xl italic">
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
          text="تصاویر نمونه‌اند (نسخه نمایشی)؛ عکس‌های واقعی به‌زودی."
        />
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
          {coachGallery.map((item, index) => (
            <Photo
              key={item.caption}
              image={item.image}
              label={item.caption}
              className={
                index % 3 === 1 ? 'aspect-[3/4] md:row-span-2 md:aspect-auto' : 'aspect-[4/3]'
              }
            />
          ))}
        </div>
        <p className="text-mute mt-6 flex items-center gap-2 text-sm">
          <Icon name="camera" className="h-4 w-4" /> برای عکس‌های بیشتر اینستاگرام را دنبال کنید.
        </p>
      </section>

      <BookingCta />
    </>
  );
}
