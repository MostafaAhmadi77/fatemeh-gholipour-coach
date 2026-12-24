// Closing call-to-action band (book an assessment), used at the bottom of several pages.
import { LinkButton } from './LinkButton';
import { BrandMark } from '@/components/brand/BrandMark';
import { Icon } from '@/components/ui';

export function BookingCta({
  title = 'قدم اول: بدنت را بشناس',
  text = 'یک وقت آنالیز رزرو کن؛ بعد با هم بهترین برنامه را انتخاب می‌کنیم.',
}) {
  return (
    <section className="container-site pb-20">
      <div className="bg-espresso text-ivory relative overflow-hidden rounded-[32px] px-6 py-14 text-center sm:px-12">
        <BrandMark
          className="text-gold/10 pointer-events-none absolute -right-8 -top-6 h-40 w-auto"
          strokeWidth={10}
        />
        <div className="bg-rose/30 pointer-events-none absolute -bottom-24 left-10 h-56 w-56 rounded-full blur-3xl" />
        <p dir="ltr" className="eyebrow text-gold relative text-center">
          Begin today
        </p>
        <h2 className="relative mt-3 text-3xl font-black sm:text-4xl">{title}</h2>
        <p className="text-soft/80 relative mx-auto mt-4 max-w-xl leading-8">{text}</p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <LinkButton to="/booking" variant="gold" size="lg">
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
