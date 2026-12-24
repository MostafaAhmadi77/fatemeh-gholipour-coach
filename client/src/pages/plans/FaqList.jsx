// Expandable FAQ. Content: data/plans.js (faq)
import { faq } from '@/data/plans';

export function FaqList() {
  return (
    <div className="flex flex-col gap-3">
      {faq.map(([question, answer]) => (
        <details
          key={question}
          className="border-line/60 bg-surface-card group rounded-2xl border p-5"
        >
          <summary className="marker:text-lime cursor-pointer font-bold">{question}</summary>
          <p className="text-soft mt-3 leading-8">{answer}</p>
        </details>
      ))}
    </div>
  );
}
