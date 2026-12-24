// Before/after card: two photos side by side (gradient panels when `photos` is missing).
import { Photo } from '@/components/site';
import { toPersianDigits } from '@/utils/digits';

export function TransformationCard({ item }) {
  return (
    <article className="ring-line bg-surface-card rounded-[26px] p-3 ring-1">
      <div className="grid grid-cols-2 gap-2">
        <Photo
          image={item.photos?.before}
          className="aspect-[3/4] rounded-[18px]"
          label={`قبل · ${item.before}`}
        />
        <Photo
          image={item.photos?.after}
          className="aspect-[3/4] rounded-[18px]"
          label={`بعد · ${item.after}`}
        />
      </div>
      <div className="flex items-center justify-between px-2 pb-1 pt-3">
        <b className="text-white">{item.name}</b>
        <span className="text-mute text-xs">
          {item.note} · {toPersianDigits(item.weeks)} هفته
        </span>
      </div>
    </article>
  );
}
