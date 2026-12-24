// Card of one assessment type on /assessments, with what it includes and a booking link.
import { LinkButton, Photo, PriceTag } from '@/components/site';
import { catalogImage } from '@/data/images';
import { Icon } from '@/components/ui';
import { toPersianDigits } from '@/utils/digits';

export function AssessmentCard({ assessment, index }) {
  return (
    <article className="ring-line bg-surface-card grid gap-6 rounded-[28px] p-4 ring-1 sm:p-5 md:grid-cols-[260px_1fr_auto] md:items-start lg:grid-cols-[300px_1fr_auto]">
      <Photo
        image={catalogImage('assessment', assessment)}
        className="aspect-[16/10] rounded-[20px] md:aspect-[4/3]"
      >
        <span className="bg-emerald absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-xl text-white">
          <Icon name={assessment.icon} className="h-5 w-5" />
        </span>
        <span className="font-display bg-ink/70 absolute right-3 top-3 rounded-full px-3 text-xl italic text-white backdrop-blur">
          {toPersianDigits(String(index + 1).padStart(2, '0'))}
        </span>
      </Photo>
      <div className="px-2 md:px-0 md:pt-3">
        <h2 className="text-2xl font-black text-white">{assessment.title}</h2>
        <p className="text-soft mt-2 leading-8">{assessment.summary}</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {assessment.includes.map((item) => (
            <li key={item} className="text-soft flex items-start gap-2 text-sm">
              <Icon name="check" className="text-sage mt-0.5 h-4 w-4 shrink-0" /> {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="border-line flex flex-row items-center justify-between gap-3 border-t pt-4 text-white md:flex-col md:items-end md:border-0 md:pt-3">
        <div className="text-left">
          <PriceTag value={assessment.price} />
          <p className="text-mute mt-1 flex items-center gap-1 text-xs">
            <Icon name="clock" className="h-3.5 w-3.5" /> {toPersianDigits(assessment.durationMin)}{' '}
            دقیقه
          </p>
        </div>
        <LinkButton to={`/booking?assessment=${assessment.id}`} size="sm">
          رزرو این معاینه
        </LinkButton>
      </div>
    </article>
  );
}
