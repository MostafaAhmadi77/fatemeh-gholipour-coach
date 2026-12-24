// Card of one assessment type on /assessments, with what it includes and a booking link.
import { LinkButton, PriceTag } from '@/components/site';
import { Icon } from '@/components/ui';
import { toPersianDigits } from '@/utils/digits';

export function AssessmentCard({ assessment, index }) {
  return (
    <article className="ring-line bg-surface-card grid gap-6 rounded-[28px] p-6 ring-1 sm:p-8 md:grid-cols-[auto_1fr_auto] md:items-start">
      <div className="flex items-center gap-4 md:flex-col md:items-start">
        <span className="bg-emerald grid h-14 w-14 place-items-center rounded-2xl text-white">
          <Icon name={assessment.icon} className="h-6 w-6" />
        </span>
        <span className="font-display text-3xl italic text-white/10">
          {toPersianDigits(String(index + 1).padStart(2, '0'))}
        </span>
      </div>
      <div>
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
      <div className="border-line flex flex-row items-center justify-between gap-3 border-t pt-4 text-white md:flex-col md:items-end md:border-0 md:pt-0">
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
