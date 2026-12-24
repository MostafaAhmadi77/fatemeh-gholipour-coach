// "سارا احمدی" text logo (the last name in lime).
import { Link } from 'react-router-dom';
import { site } from '@/config/site';
import { cn } from '@/utils/cn';

export function SiteLogo({ className }) {
  return (
    <Link to="/" className={cn('text-lg font-black', className)}>
      {site.coachFirstName}
      <span className="text-lime">{site.coachLastName}</span>
    </Link>
  );
}
