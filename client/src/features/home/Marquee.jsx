// Lime scrolling band: "قدرت • انضباط • نتیجه • ". Text: data/home.js (marqueeText)
import { marqueeText } from '@/data/home';

export function Marquee() {
  const line = marqueeText.repeat(12);
  return (
    <div
      className="bg-lime text-ink mt-16 overflow-hidden whitespace-nowrap py-3 text-lg font-black"
      aria-hidden="true"
    >
      {/* two copies side by side so the loop is seamless */}
      <div className="animate-marquee flex w-max motion-reduce:animate-none">
        <span className="pe-1">{line}</span>
        <span className="pe-1">{line}</span>
      </div>
    </div>
  );
}
