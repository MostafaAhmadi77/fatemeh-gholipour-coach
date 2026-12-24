// Home hero: big headline, two buttons, coach "portrait" art with floating stat cards.
import { ArtPanel, LinkButton } from '@/components/site';
import { Icon } from '@/components/ui';
import { coachStats } from '@/data/coach';
import { homeHero } from '@/data/home';

export function HeroSection() {
  return (
    <section className="bg-cream relative overflow-hidden">
      <div className="animate-drift bg-blush/70 pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full blur-3xl" />
      <div className="container-site relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_.9fr]">
        <div className="animate-rise">
          <p dir="ltr" className="eyebrow text-right">
            {homeHero.kicker}
          </p>
          <h1 className="text-espresso mt-4 text-[40px] font-black leading-[1.25] sm:text-[60px]">
            {homeHero.title}
            <br />
            <span className="from-gold-deep via-rose to-gold-deep bg-gradient-to-l bg-clip-text text-transparent">
              {homeHero.titleAccent}
            </span>
          </h1>
          <p className="text-cocoa mt-6 max-w-xl leading-8 sm:text-lg">{homeHero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton to={homeHero.primary.to} size="lg">
              <Icon name="calendar" /> {homeHero.primary.label}
            </LinkButton>
            <LinkButton to={homeHero.secondary.to} variant="outline" size="lg">
              {homeHero.secondary.label}
            </LinkButton>
          </div>
          <dl className="border-sand mt-10 grid max-w-lg grid-cols-3 gap-4 border-t pt-6">
            {coachStats.slice(0, 3).map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-espresso text-2xl font-black">{stat.value}</dd>
                <dd className="text-taupe mt-1 text-xs">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <ArtPanel tone="espresso" className="shadow-soft aspect-[4/5]">
            <p
              dir="ltr"
              className="font-display text-gold/80 absolute left-7 top-7 text-3xl italic leading-tight"
            >
              Fatemeh
              <br />
              Gholipour
            </p>
          </ArtPanel>
          <div className="animate-rise bg-ivory/95 shadow-soft absolute -right-3 top-10 rounded-2xl p-4 backdrop-blur sm:-right-8">
            <p className="text-taupe text-xs">امتیاز شاگردان</p>
            <p className="text-espresso mt-1 flex items-center gap-1.5 text-xl font-black">
              ۴٫۹ <Icon name="star" className="text-gold-deep h-4 w-4" />
            </p>
          </div>
          <div className="bg-espresso text-ivory shadow-soft ring-gold/30 absolute -left-3 bottom-10 rounded-2xl p-4 ring-1 sm:-left-8">
            <p className="text-mute text-xs">برنامه این هفته</p>
            <p className="mt-1 text-sm font-bold">۳ جلسه · ۴۵ دقیقه</p>
          </div>
        </div>
      </div>
    </section>
  );
}
