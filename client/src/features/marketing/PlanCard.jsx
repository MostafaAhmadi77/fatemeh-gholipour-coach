// One pricing card. "انتخاب پلن" opens the contact form with ?plan=<id> preselected.
import { Link } from 'react-router-dom';
import { Icon } from '@/components/ui';
import { QUARTERLY_DISCOUNT } from '@/data/plans';
import { cn } from '@/utils/cn';
import { formatPrice } from '@/utils/formatPrice';

export function PlanCard({ plan, quarterly = false }) {
  const price = quarterly ? Math.round(plan.monthly * (1 - QUARTERLY_DISCOUNT)) : plan.monthly;

  return (
    <article
      className={cn(
        'bg-surface-card relative flex flex-col gap-4 rounded-[22px] border p-6',
        plan.popular ? 'border-lime shadow-glow' : 'border-line/60',
      )}
    >
      {plan.popular && (
        <span className="bg-lime text-ink absolute -top-3 right-6 rounded-full px-3 py-0.5 text-xs font-bold">
          محبوب‌ترین
        </span>
      )}
      <h3 className="text-xl font-bold">{plan.name}</h3>
      <p>
        <b className="text-3xl font-black">{formatPrice(price)}</b>{' '}
        <span className="text-mute text-sm">تومان / ماه</span>
      </p>
      <ul className="flex flex-1 flex-col gap-2 text-sm">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-2">
            <Icon name="check" className="text-lime h-5 w-5 shrink-0" />
            {feature}
          </li>
        ))}
      </ul>
      <Link
        to={`/contact?plan=${plan.id}`}
        className={cn(
          'rounded-full py-3 text-center text-sm font-bold',
          plan.popular ? 'bg-lime text-ink' : 'ring-line hover:ring-lime ring-1',
        )}
      >
        انتخاب پلن
      </Link>
    </article>
  );
}
