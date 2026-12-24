// Home hero: background photo, headline, two call-to-action buttons. Texts: data/home.js
import { Link } from 'react-router-dom';
import { Icon } from '@/components/ui';
import { site } from '@/config/site';
import { hero } from '@/data/home';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <img
        src={site.heroImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-left opacity-90"
      />
      <div className="from-ink via-ink/85 absolute inset-0 bg-gradient-to-l to-transparent" />

      <div className="relative mx-auto flex min-h-[640px] max-w-6xl items-center px-4 py-20">
        <div className="max-w-xl">
          <p className="text-lime mb-4 flex items-center gap-2 text-sm font-bold">
            <span className="bg-lime h-px w-8" /> {hero.kicker}
          </p>
          <h1 className="text-5xl font-black leading-[1.25] sm:text-6xl">
            {hero.titleLine1}
            <br />
            <span className="text-lime">{hero.titleAccent}</span> {hero.titleTail}
          </h1>
          <p className="mt-6 text-xl font-bold">{hero.subtitle}</p>
          <p className="text-soft mt-2">{hero.text}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to={hero.primaryCta.to}
              className="bg-lime text-ink shadow-glow inline-flex items-center gap-2 rounded-full px-7 py-4 font-bold"
            >
              {hero.primaryCta.label} <Icon name="arrowLeft" className="h-4 w-4" />
            </Link>
            <Link to={hero.secondaryCta.to} className="inline-flex items-center gap-3 font-bold">
              <span className="text-lime ring-lime grid h-12 w-12 place-items-center rounded-full ring-1">
                <Icon name="play" className="h-4 w-4" />
              </span>
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
