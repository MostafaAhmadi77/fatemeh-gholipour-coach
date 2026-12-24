// The six main sections of the site as elegant link cards.
import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/site';
import { Icon } from '@/components/ui';
import { homePaths } from '@/data/home';
import { toPersianDigits } from '@/utils/digits';

export function PathsGrid() {
  return (
    <section className="container-site py-20">
      <SectionHeading eyebrow="Explore" title="هر آنچه برای مسیرت لازم داری" align="center" />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {homePaths.map((path, index) => (
          <Link
            key={path.to}
            to={path.to}
            className="ring-sand hover:shadow-soft group relative overflow-hidden rounded-[24px] bg-white/60 p-6 ring-1 transition duration-300 hover:-translate-y-1 hover:bg-white"
          >
            <span className="font-display text-sand group-hover:text-gold absolute left-5 top-4 text-4xl italic transition">
              {toPersianDigits(String(index + 1).padStart(2, '0'))}
            </span>
            <span className="bg-cream text-gold-deep group-hover:bg-espresso group-hover:text-gold grid h-12 w-12 place-items-center rounded-2xl transition">
              <Icon name={path.icon} />
            </span>
            <h3 className="text-espresso mt-5 text-lg font-black">{path.title}</h3>
            <p className="text-taupe mt-1 text-sm">{path.text}</p>
            <span className="text-gold-deep mt-5 inline-flex items-center gap-1 text-[13px] font-bold">
              مشاهده{' '}
              <Icon name="arrowLeft" className="h-4 w-4 transition group-hover:-translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
