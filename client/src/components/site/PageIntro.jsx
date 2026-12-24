// Top band of every inner public page: eyebrow, title, intro text and soft decorative shapes.
import { BrandMark } from '@/components/brand/BrandMark';

export function PageIntro({ eyebrow, title, text, children }) {
  return (
    <section className="border-line bg-surface-raised relative overflow-hidden border-b">
      <div className="animate-drift bg-emerald-deep/70 pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full blur-3xl" />
      <div className="bg-sage-soft/80 pointer-events-none absolute -bottom-32 right-1/3 h-72 w-72 rounded-full blur-3xl" />
      <BrandMark
        className="text-sage/20 pointer-events-none absolute -left-10 bottom-6 h-40 w-auto sm:h-56"
        strokeWidth={10}
      />
      <div className="container-site relative py-14 sm:py-20">
        {eyebrow && (
          <p dir="ltr" className="eyebrow text-right">
            {eyebrow}
          </p>
        )}
        <h1 className="animate-rise mt-3 max-w-3xl text-[34px] font-black leading-[1.3] text-white sm:text-[52px]">
          {title}
        </h1>
        {text && <p className="text-soft mt-5 max-w-2xl leading-8 sm:text-lg">{text}</p>}
        {children}
      </div>
    </section>
  );
}
