// "فعالیت‌های اخیر" list on the coach dashboard.
import { Link } from 'react-router-dom';
import { Icon } from '@/components/ui';
import { timeAgo } from '@/utils/dates';

export function ActivityFeed({ items }) {
  return (
    <ul className="flex flex-col gap-1">
      {items.slice(0, 8).map((item, index) => (
        <li key={index}>
          <Link
            to={item.to}
            className="hover:bg-surface-raised flex items-center gap-3 rounded-xl p-2.5"
          >
            <span className="bg-lime/10 text-lime grid h-9 w-9 shrink-0 place-items-center rounded-xl">
              <Icon name={item.icon} className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1 truncate text-sm">{item.text}</span>
            <span className="text-mute shrink-0 text-xs">{timeAgo(item.time)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
