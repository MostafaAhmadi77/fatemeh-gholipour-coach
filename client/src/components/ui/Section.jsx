// Centered page section with the standard width and vertical padding.
import { cn } from '@/utils/cn';

export function Section({ children, className, id }) {
  return (
    <section id={id} className={cn('mx-auto max-w-6xl px-4 py-16', className)}>
      {children}
    </section>
  );
}
