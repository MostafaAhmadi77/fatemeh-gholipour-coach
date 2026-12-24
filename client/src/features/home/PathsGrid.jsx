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
            className="ring-line hover:shadow-soft bg-surface-card hover:bg-surface-raised group relative overflow-hidden rounded-[24px] p-6 ring-1 transition duration-300 hover:-translate-y-1"
          >
            <span className="font-display group-hover:text-sage absolute left-5 top-4 text-4xl italic text-white/10 transition">
              {toPersianDigits(String(index + 1).padStart(2, '0'))}
            </span>
            <span className="bg-emerald/20 text-sage group-hover:bg-sage group-hover:text-ink grid h-12 w-12 place-items-center rounded-2xl transition">
              <Icon name={path.icon} />
            </span>
            <h3 className="mt-5 text-lg font-black text-white">{path.title}</h3>
            <p className="text-mute mt-1 text-sm">{path.text}</p>
            <span className="text-sage mt-5 inline-flex items-center gap-1 text-[13px] font-bold">
              مشاهده{' '}
              <Icon name="arrowLeft" className="h-4 w-4 transition group-hover:-translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
