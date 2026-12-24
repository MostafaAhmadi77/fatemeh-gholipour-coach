// Card of one assessment type on /assessments, with what it includes and a booking link.
import { LinkButton, PriceTag } from '@/components/site';
import { Icon } from '@/components/ui';
import { toPersianDigits } from '@/utils/digits';

export function AssessmentCard({ assessment, index }) {
  return (
    <article className="ring-sand grid gap-6 rounded-[28px] bg-white/70 p-6 ring-1 sm:p-8 md:grid-cols-[auto_1fr_auto] md:items-start">
      <div className="flex items-center gap-4 md:flex-col md:items-start">
        <span className="bg-espresso text-gold grid h-14 w-14 place-items-center rounded-2xl">
          <Icon name={assessment.icon} className="h-6 w-6" />
        </span>
        <span className="font-display text-sand text-3xl italic">
          {toPersianDigits(String(index + 1).padStart(2, '0'))}
        </span>
      </div>
      <div>
        <h2 className="text-espresso text-2xl font-black">{assessment.title}</h2>
        <p className="text-cocoa mt-2 leading-8">{assessment.summary}</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {assessment.includes.map((item) => (
            <li key={item} className="text-cocoa flex items-start gap-2 text-sm">
              <Icon name="check" className="text-gold-deep mt-0.5 h-4 w-4 shrink-0" /> {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="border-sand text-espresso flex flex-row items-center justify-between gap-3 border-t pt-4 md:flex-col md:items-end md:border-0 md:pt-0">
        <div className="text-left">
          <PriceTag value={assessment.price} />
          <p className="text-taupe mt-1 flex items-center gap-1 text-xs">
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
