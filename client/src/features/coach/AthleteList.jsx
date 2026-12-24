// List of athletes with program type, current weight, change since start and unread badge.
import { Link } from 'react-router-dom';
import { Avatar, Badge } from '@/components/ui';
import { useCatalog } from '@/hooks/api/useCatalog';
import { latestWeight } from '@/utils/athlete';
import { toPersianDigits } from '@/utils/digits';

function WeightInfo({ athlete }) {
  const now = latestWeight(athlete);
  if (!now) return null;
  const change = athlete.startWeight ? now - athlete.startWeight : 0;
  return (
    <>
      {' · '}
      {toPersianDigits(now)} کیلو
      {change !== 0 && (
        <span className={change < 0 ? 'text-gold' : 'text-warn'}>
          {' '}
          ({change > 0 ? '+' : '−'}
          {toPersianDigits(Math.abs(change).toFixed(1))})
        </span>
      )}
    </>
  );
}

export function AthleteList({ athletes, unread = {}, linkTo }) {
  const { programTypes } = useCatalog();
  const programTitle = (id) => programTypes.find((p) => p.id === id)?.title ?? 'بدون برنامه';

  return (
    <ul className="flex flex-col gap-2">
      {athletes.map((athlete) => (
        <li key={athlete.id}>
          <Link
            to={linkTo(athlete)}
            className="bg-surface-raised/50 hover:bg-surface-raised flex items-center gap-3 rounded-2xl p-3 transition"
          >
            <Avatar name={athlete.name} />
            <div className="min-w-0 flex-1">
              <b>{athlete.name}</b>
              <p className="text-mute truncate text-xs">
                {programTitle(athlete.programTypeId)}
                <WeightInfo athlete={athlete} />
              </p>
            </div>
            {unread[athlete.id] ? <Badge>{toPersianDigits(unread[athlete.id])}</Badge> : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}
