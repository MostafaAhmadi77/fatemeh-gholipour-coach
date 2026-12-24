// Section heading: small lime "kicker" line + big title with one highlighted word.
//   <SectionTitle kicker="خدمات" title="هر چیزی که برای" accent="تغییر" tail="لازم داری" />
import { cn } from '@/utils/cn';

export function SectionTitle({ kicker, title, accent, tail, className }) {
  return (
    <div className={cn('mb-8', className)}>
      {kicker && (
        <p className="text-lime mb-2 flex items-center gap-2 text-sm font-bold">
          <span className="bg-lime h-px w-8" />
          {kicker}
        </p>
      )}
      <h2 className="text-3xl font-black leading-tight sm:text-4xl">
        {title} {accent && <span className="text-lime">{accent}</span>} {tail}
      </h2>
    </div>
  );
}
