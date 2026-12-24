// "How it works" — four steps from assessment to results.
import { SectionHeading } from '@/components/site';
import { homeSteps } from '@/data/home';
import { toPersianDigits } from '@/utils/digits';

export function StepsSection() {
  return (
    <section className="border-line bg-surface-raised border-y py-20">
      <div className="container-site">
        <SectionHeading eyebrow="The method" title="مسیر همکاری ما" align="center" />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {homeSteps.map((step, index) => (
            <li key={step.title} className="bg-ink ring-line relative rounded-[24px] p-6 ring-1">
              <span className="bg-emerald grid h-10 w-10 place-items-center rounded-full text-sm font-black text-white">
                {toPersianDigits(index + 1)}
              </span>
              <h3 className="mt-4 font-black text-white">{step.title}</h3>
              <p className="text-soft mt-2 text-sm leading-7">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
