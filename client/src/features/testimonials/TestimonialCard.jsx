// One client quote: stars, text, name, program and result badge.
import { StarRating } from '@/components/site';
import { initial } from '@/utils/athlete';

export function TestimonialCard({ item }) {
  return (
    <figure className="ring-line bg-surface-card flex h-full flex-col rounded-[26px] p-6 ring-1">
      <div className="flex items-center justify-between">
        <StarRating value={item.rating} />
        {item.result && (
          <span className="bg-emerald rounded-full px-3 py-1 text-[11px] font-bold text-white">
            {item.result}
          </span>
        )}
      </div>
      <blockquote className="text-soft mt-4 flex-1 leading-8">
        <span className="font-display text-sage text-4xl leading-none">“</span>
        {item.text}
      </blockquote>
      <figcaption className="border-line mt-5 flex items-center gap-3 border-t pt-4">
        <span className="bg-emerald grid h-10 w-10 place-items-center rounded-full font-bold text-white">
          {initial(item.name)}
        </span>
        <span>
          <b className="block text-sm text-white">{item.name}</b>
          <span className="text-mute text-xs">{item.program}</span>
        </span>
      </figcaption>
    </figure>
  );
}
