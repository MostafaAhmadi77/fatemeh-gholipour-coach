// Feature-by-plan comparison table. Content: data/plans.js (planComparison)
import { planComparison, plans } from '@/data/plans';

export function PlanComparisonTable() {
  return (
    <div className="border-line/60 overflow-x-auto rounded-[22px] border">
      <table className="w-full min-w-[560px] text-sm">
        <thead className="bg-surface-card">
          <tr>
            <th className="p-4 text-right">امکانات</th>
            {plans.map((plan) => (
              <th key={plan.id} className="p-4">
                {plan.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {planComparison.map(([feature, ...cells]) => (
            <tr key={feature} className="border-line/60 border-t">
              <td className="p-4">{feature}</td>
              {cells.map((cell, index) => (
                <td
                  key={index}
                  className={`p-4 text-center ${cell === '✓' ? 'text-lime' : 'text-mute'}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
