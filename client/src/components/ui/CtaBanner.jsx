// Lime call-to-action banner at the bottom of public pages.
import { Link } from 'react-router-dom';
import { Section } from './Section';

export function CtaBanner({ title, text, to, label }) {
  return (
    <Section>
      <div className="bg-lime text-ink flex flex-col items-start gap-4 rounded-[28px] p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div>
          <h2 className="text-2xl font-black sm:text-3xl">{title}</h2>
          <p className="text-ink/70 mt-1">{text}</p>
        </div>
        <Link to={to} className="bg-ink rounded-full px-6 py-3 font-bold text-white">
          {label}
        </Link>
      </div>
    </Section>
  );
}
