// Home hero: big headline, two buttons, coach "portrait" art with floating stat cards.
import { LinkButton, Photo } from '@/components/site';
import { coachPhotos } from '@/data/images';
import { Icon } from '@/components/ui';
import { coachStats } from '@/data/coach';
import { homeHero } from '@/data/home';

export function HeroSection() {
  return (
    <section className="bg-surface-raised relative overflow-hidden">
      <div className="animate-drift bg-emerald-deep/70 pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full blur-3xl" />
      <div className="container-site relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_.9fr]">
        <div className="animate-rise">
          <p dir="ltr" className="eyebrow text-right">
            {homeHero.kicker}
          </p>
          <h1 className="mt-4 text-[40px] font-black leading-[1.25] text-white sm:text-[60px]">
            {homeHero.title}
            <br />
            <span className="from-sage via-sage-soft to-sage bg-gradient-to-l bg-clip-text text-transparent">
              {homeHero.titleAccent}
            </span>
          </h1>
          <p className="text-soft mt-6 max-w-xl leading-8 sm:text-lg">{homeHero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton to={homeHero.primary.to} size="lg">
              <Icon name="calendar" /> {homeHero.primary.label}
            </LinkButton>
            <LinkButton to={homeHero.secondary.to} variant="outline" size="lg">
              {homeHero.secondary.label}
            </LinkButton>
          </div>
          <dl className="border-line mt-10 grid max-w-lg grid-cols-3 gap-4 border-t pt-6">
            {coachStats.slice(0, 3).map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-2xl font-black text-white">{stat.value}</dd>
                <dd className="text-mute mt-1 text-xs">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <Photo image={coachPhotos.hero} className="shadow-soft aspect-[4/5]" eager>
            <div className="from-ink/70 pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b to-transparent" />
            <p
              dir="ltr"
              className="font-display text-sage absolute left-7 top-7 text-3xl italic leading-tight"
            >
              Fatemeh
              <br />
              Gholipour
            </p>
          </Photo>
          <div className="animate-rise bg-ink/95 shadow-soft absolute -right-3 top-10 rounded-2xl p-4 backdrop-blur sm:-right-8">
            <p className="text-mute text-xs">امتیاز شاگردان</p>
            <p className="mt-1 flex items-center gap-1.5 text-xl font-black text-white">
              ۴٫۹ <Icon name="star" className="text-sage h-4 w-4" />
            </p>
          </div>
          <div className="bg-sage text-ink shadow-glow ring-sage/30 absolute -left-3 bottom-10 rounded-2xl p-4 ring-1 sm:-left-8">
            <p className="text-ink/70 text-xs">برنامه این هفته</p>
            <p className="mt-1 text-sm font-bold">۳ جلسه · ۴۵ دقیقه</p>
          </div>
        </div>
      </div>
    </section>
  );
}
