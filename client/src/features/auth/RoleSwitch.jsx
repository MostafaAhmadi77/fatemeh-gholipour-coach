// Two-part switch on the login page: «شاگرد» or «مربی».
import { cn } from '@/utils/cn';

const ROLES = [
  { id: 'athlete', label: 'شاگرد' },
  { id: 'coach', label: 'مربی' },
];

export function RoleSwitch({ value, onChange }) {
  return (
    <div role="tablist" className="bg-surface border-line grid grid-cols-2 gap-1 rounded-full border p-1">
      {ROLES.map((r) => (
        <button
          key={r.id}
          type="button"
          role="tab"
          aria-selected={value === r.id}
          onClick={() => onChange(r.id)}
          className={cn(
            'rounded-full py-2.5 text-sm font-bold transition',
            value === r.id ? 'bg-sage text-ink' : 'text-soft hover:text-white',
          )}
        >
          {r.label}
        </button>
      ))}
    </div>
  );
}
