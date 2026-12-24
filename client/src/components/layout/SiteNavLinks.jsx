// The public menu links. Used by the desktop header and the mobile menu.
import { NavLink } from 'react-router-dom';
import { siteNavLinks } from '@/data/navigation';
import { cn } from '@/utils/cn';

export function SiteNavLinks({ linkClassName, activeClassName, idleClassName, onNavigate }) {
  return siteNavLinks.map((link) => (
    <NavLink
      key={link.to}
      to={link.to}
      end
      onClick={onNavigate}
      className={({ isActive }) => cn(linkClassName, isActive ? activeClassName : idleClassName)}
    >
      {link.label}
    </NavLink>
  ));
}
