// List of athletes with goal, current weight, change since start and unread badge.
import { Link } from 'react-router-dom';
import { Avatar, Badge } from '@/components/ui';
import { latestWeight } from '@/utils/athlete';
import { toPersianDigits } from '@/utils/digits';

export function AthleteList({ athletes, unread = {}, linkTo }) {
  return (
    <ul className="flex flex-col gap-2">
      {athletes.map((athlete) => {
        const change = latestWeight(athlete) - athlete.startWeight;
        return (
          <li key={athlete.id}>
            <Link
              to={linkTo(athlete)}
              className="bg-surface-raised/60 hover:bg-surface-raised flex items-center gap-3 rounded-2xl p-3 transition"
            >
              <Avatar name={athlete.name} />
              <div className="min-w-0 flex-1">
                <b>{athlete.name}</b>
                <p className="text-mute text-xs">
                  {athlete.goal || 'بدون هدف'} · {toPersianDigits(latestWeight(athlete))} کیلو
                  {change !== 0 && (
                    <span className={change < 0 ? 'text-lime' : 'text-warn'}>
                      {' '}
                      ({change > 0 ? '+' : '−'}
                      {toPersianDigits(Math.abs(change).toFixed(1))})
                    </span>
                  )}
                </p>
              </div>
              {unread[athlete.id] ? <Badge>{toPersianDigits(unread[athlete.id])}</Badge> : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
