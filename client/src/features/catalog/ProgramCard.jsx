// Card of one program type (used on /programs and the home page).
import { Link } from 'react-router-dom';
import { PriceTag } from '@/components/site';
import { Icon } from '@/components/ui';
import { toPersianDigits } from '@/utils/digits';

export function ProgramCard({ program }) {
  return (
    <Link
      to={`/programs/${program.id}`}
      className="ring-line hover:shadow-soft bg-surface-card hover:bg-surface-raised group flex flex-col rounded-[26px] p-6 ring-1 transition duration-300 hover:-translate-y-1"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="bg-emerald grid h-12 w-12 place-items-center rounded-2xl text-white">
          <Icon name="sparkle" />
        </span>
        {program.featured && (
          <span className="bg-emerald rounded-full px-3 py-1 text-[11px] font-bold text-white">
            محبوب
          </span>
        )}
      </div>
      <h3 className="mt-5 text-xl font-black text-white">{program.title}</h3>
      <p className="text-sage mt-1 text-sm">{program.tagline}</p>
      <p className="text-soft mt-3 flex-1 text-sm leading-7">{program.description}</p>
      <div className="border-line mt-5 flex items-center justify-between border-t pt-4 text-white">
        <PriceTag value={program.price} per="ماه" />
        <span className="text-mute text-xs">
          {program.sessionsPerWeek
            ? `${toPersianDigits(program.sessionsPerWeek)} جلسه در هفته`
            : 'بدون جلسه تمرین'}
        </span>
      </div>
    </Link>
  );
}
