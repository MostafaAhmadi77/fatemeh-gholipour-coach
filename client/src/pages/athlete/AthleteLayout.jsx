// Frame of the athlete (student) panel + background workout reminder.
import { PanelLayout } from '@/components/layout/PanelLayout';
import { useAuth } from '@/context/AuthContext';
import { athleteNavLinks } from '@/data/navigation';
import { useWorkoutReminder } from '@/features/workout/useWorkoutReminder';

export default function AthleteLayout() {
  const { session } = useAuth();
  useWorkoutReminder(session?.athleteId);
  return <PanelLayout items={athleteNavLinks} subtitle={`پنل شاگرد · ${session?.name ?? ''}`} />;
}
