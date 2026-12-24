// The public menu links. Used by the desktop header, the mobile menu and the footer.
import { NavLink } from 'react-router-dom';
import { siteNavLinks } from '@/data/navigation';
import { cn } from '@/utils/cn';

export function SiteNavLinks({ linkClassName, activeClassName, idleClassName }) {
  return siteNavLinks.map((link) => (
    <NavLink
      key={link.to}
      to={link.to}
      className={({ isActive }) => cn(linkClassName, isActive ? activeClassName : idleClassName)}
    >
      {link.label}
    </NavLink>
  ));
}
