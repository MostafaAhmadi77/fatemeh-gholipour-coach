// Closing call-to-action band (book an assessment), used at the bottom of several pages.
import { LinkButton } from './LinkButton';
import { BrandMark } from '@/components/brand/BrandMark';
import { Icon } from '@/components/ui';
import { bannerPhoto } from '@/data/images';

export function BookingCta({
  title = 'قدم اول: بدنت را بشناس',
  text = 'یک وقت آنالیز رزرو کن؛ بعد با هم بهترین برنامه را انتخاب می‌کنیم.',
}) {
  return (
    <section className="container-site pb-20">
      <div className="bg-emerald relative overflow-hidden rounded-[32px] px-6 py-14 text-center text-white sm:px-12">
        <img
          src={bannerPhoto.src}
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity"
        />
        <div className="from-emerald/95 via-emerald/80 to-emerald-deep/80 pointer-events-none absolute inset-0 bg-gradient-to-l" />
        <BrandMark
          className="pointer-events-none absolute -right-8 -top-6 h-40 w-auto text-white/10"
          strokeWidth={10}
        />
        <div className="bg-emerald-deep/70 pointer-events-none absolute -bottom-24 left-10 h-56 w-56 rounded-full blur-3xl" />
        <p dir="ltr" className="eyebrow !text-sage-soft relative text-center">
          Begin today
        </p>
        <h2 className="relative mt-3 text-3xl font-black sm:text-4xl">{title}</h2>
        <p className="relative mx-auto mt-4 max-w-xl leading-8 text-white/85">{text}</p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <LinkButton to="/booking" variant="ink" size="lg">
            <Icon name="calendar" /> رزرو وقت معاینه
          </LinkButton>
          <LinkButton to="/assessments" variant="light" size="lg">
            انواع آنالیز
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
