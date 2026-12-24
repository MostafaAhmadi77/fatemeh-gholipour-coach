// The 3 pricing cards (home + plans page). Content: data/plans.js
import { plans } from '@/data/plans';
import { PlanCard } from './PlanCard';

export function PlansGrid({ quarterly = false }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {plans.map((plan) => (
        <PlanCard key={plan.id} plan={plan} quarterly={quarterly} />
      ))}
    </div>
  );
}
