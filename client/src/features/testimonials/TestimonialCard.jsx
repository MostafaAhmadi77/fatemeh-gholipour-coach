// One client quote: stars, text, name, program and result badge.
import { StarRating } from '@/components/site';
import { initial } from '@/utils/athlete';

export function TestimonialCard({ item }) {
  return (
    <figure className="ring-sand flex h-full flex-col rounded-[26px] bg-white/70 p-6 ring-1">
      <div className="flex items-center justify-between">
        <StarRating value={item.rating} />
        {item.result && (
          <span className="bg-espresso text-gold rounded-full px-3 py-1 text-[11px] font-bold">
            {item.result}
          </span>
        )}
      </div>
      <blockquote className="text-cocoa mt-4 flex-1 leading-8">
        <span className="font-display text-gold text-4xl leading-none">“</span>
        {item.text}
      </blockquote>
      <figcaption className="border-sand mt-5 flex items-center gap-3 border-t pt-4">
        <span className="bg-blush text-rose grid h-10 w-10 place-items-center rounded-full font-bold">
          {initial(item.name)}
        </span>
        <span>
          <b className="text-espresso block text-sm">{item.name}</b>
          <span className="text-taupe text-xs">{item.program}</span>
        </span>
      </figcaption>
    </figure>
  );
}
