// The 4 collaboration steps (home + services page). Content: data/services.js
import { steps } from '@/data/services';

export function StepsGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step) => (
        <div key={step.n} className="border-line/60 rounded-[22px] border p-6">
          <b className="text-lime text-3xl font-black">{step.n}</b>
          <h3 className="mt-3 font-bold">{step.title}</h3>
          <p className="text-mute mt-1 text-sm leading-7">{step.text}</p>
        </div>
      ))}
    </div>
  );
}
