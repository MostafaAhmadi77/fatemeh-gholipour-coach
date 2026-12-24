// Card of one program type (used on /programs and the home page).
import { Link } from 'react-router-dom';
import { Photo, PriceTag } from '@/components/site';
import { catalogImage } from '@/data/images';
import { Icon } from '@/components/ui';
import { toPersianDigits } from '@/utils/digits';

export function ProgramCard({ program }) {
  return (
    <Link
      to={`/programs/${program.id}`}
      className="ring-line hover:shadow-soft bg-surface-card hover:bg-surface-raised group flex flex-col overflow-hidden rounded-[26px] ring-1 transition duration-300 hover:-translate-y-1"
    >
      <Photo
        image={catalogImage('program', program)}
        className="m-2 aspect-[16/10] rounded-[20px]"
        imgClassName="transition duration-500 group-hover:scale-105"
      >
        <span className="bg-emerald shadow-deep absolute bottom-3 left-3 grid h-10 w-10 place-items-center rounded-xl text-white">
          <Icon name="sparkle" />
        </span>
        {program.featured && (
          <span className="bg-sage text-ink absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold">
            محبوب
          </span>
        )}
      </Photo>
      <div className="flex flex-1 flex-col p-6 pt-3">
        <h3 className="text-xl font-black text-white">{program.title}</h3>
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
      </div>
    </Link>
  );
}
