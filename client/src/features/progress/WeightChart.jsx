// Weight-over-time line chart (recharts).
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { EmptyState } from '@/components/ui';
import { shortDate } from '@/utils/dates';
import { toPersianDigits } from '@/utils/digits';

const axisTick = { fill: '#9AA08F', fontSize: 11, fontFamily: 'Vazirmatn' };

export function WeightChart({ weights, height = 240 }) {
  if (weights.length < 2) return <EmptyState title="برای نمودار حداقل دو وزن لازم است." />;

  const data = weights.map((entry) => ({ date: shortDate(entry.date), kg: entry.kg }));
  const min = Math.floor(Math.min(...weights.map((w) => w.kg)) - 1);
  const max = Math.ceil(Math.max(...weights.map((w) => w.kg)) + 1);

  return (
    <div dir="ltr" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 12, bottom: 0, left: -18 }}>
          <CartesianGrid stroke="#30362B" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="date" tick={axisTick} tickLine={false} axisLine={{ stroke: '#30362B' }} />
          <YAxis
            domain={[min, max]}
            tickFormatter={toPersianDigits}
            tick={axisTick}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              background: '#22261F',
              border: '1px solid #30362B',
              borderRadius: 12,
              fontFamily: 'Vazirmatn',
              direction: 'rtl',
            }}
            labelStyle={{ color: '#9AA08F' }}
            formatter={(value) => [`${toPersianDigits(value)} کیلو`, 'وزن']}
          />
          <Line
            type="monotone"
            dataKey="kg"
            stroke="#C6F022"
            strokeWidth={3}
            dot={{ r: 4, fill: '#C6F022' }}
            activeDot={{ r: 6 }}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
