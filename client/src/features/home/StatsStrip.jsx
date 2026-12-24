// Three stat cards overlapping the bottom of the hero. Content: data/home.js
import { Icon } from '@/components/ui';
import { stats } from '@/data/home';

export function StatsStrip() {
  return (
    <div className="relative mx-auto -mt-12 grid max-w-6xl gap-4 px-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="border-line/60 bg-surface-card flex items-center justify-between rounded-[22px] border p-6"
        >
          <div>
            <b className="text-4xl font-black">{stat.value}</b>
            <p className="text-mute text-sm">{stat.label}</p>
          </div>
          <span className="bg-lime/10 text-lime grid h-12 w-12 place-items-center rounded-xl">
            <Icon name={stat.icon} />
          </span>
        </div>
      ))}
    </div>
  );
}
