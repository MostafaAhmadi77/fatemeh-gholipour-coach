// Numbered service cards (home + services page). Content: data/services.js
import { services } from '@/data/services';
import { toPersianDigits } from '@/utils/digits';

export function ServicesGrid({ limit }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.slice(0, limit).map((service, index) => (
        <article
          key={service.title}
          className="border-line/60 bg-surface-card hover:border-lime/50 rounded-[22px] border p-6 transition hover:-translate-y-1"
        >
          <span className="bg-lime/10 text-lime mb-4 grid h-11 w-11 place-items-center rounded-xl font-black">
            {toPersianDigits(index + 1)}
          </span>
          <h3 className="mb-2 text-lg font-bold">{service.title}</h3>
          <p className="text-mute text-sm leading-7">{service.text}</p>
        </article>
      ))}
    </div>
  );
}
