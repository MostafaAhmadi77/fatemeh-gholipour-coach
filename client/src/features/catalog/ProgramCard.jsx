// Card of one program type (used on /programs and the home page).
import { Link } from 'react-router-dom';
import { PriceTag } from '@/components/site';
import { Icon } from '@/components/ui';
import { toPersianDigits } from '@/utils/digits';

export function ProgramCard({ program }) {
  return (
    <Link
      to={`/programs/${program.id}`}
      className="ring-sand hover:shadow-soft group flex flex-col rounded-[26px] bg-white/70 p-6 ring-1 transition duration-300 hover:-translate-y-1 hover:bg-white"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="bg-espresso text-gold grid h-12 w-12 place-items-center rounded-2xl">
          <Icon name="sparkle" />
        </span>
        {program.featured && (
          <span className="bg-blush text-rose rounded-full px-3 py-1 text-[11px] font-bold">
            محبوب
          </span>
        )}
      </div>
      <h3 className="text-espresso mt-5 text-xl font-black">{program.title}</h3>
      <p className="text-gold-deep mt-1 text-sm">{program.tagline}</p>
      <p className="text-cocoa mt-3 flex-1 text-sm leading-7">{program.description}</p>
      <div className="border-sand text-espresso mt-5 flex items-center justify-between border-t pt-4">
        <PriceTag value={program.price} per="ماه" />
        <span className="text-taupe text-xs">
          {program.sessionsPerWeek
            ? `${toPersianDigits(program.sessionsPerWeek)} جلسه در هفته`
            : 'بدون جلسه تمرین'}
        </span>
      </div>
    </Link>
  );
}
