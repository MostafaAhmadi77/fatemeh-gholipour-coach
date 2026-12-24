// Rounded dark card + its heading.
import { cn } from '@/utils/cn';

export function Card({ className, ...props }) {
  return (
    <div
      className={cn('border-line/60 bg-surface-card rounded-[22px] border p-5', className)}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }) {
  return <h2 className={cn('text-lg font-bold', className)} {...props} />;
}
