// Frame of the athlete dashboard. The menu only lists the modules of the athlete's program.
import { PanelLayout } from '@/components/layout/PanelLayout';
import { useAuth } from '@/context/AuthContext';
import { useMyModules } from '@/features/athlete/useMyModules';
import { useWorkoutReminder } from '@/features/workout/useWorkoutReminder';

export default function AthleteLayout() {
  const { session } = useAuth();
  const { menu, programType } = useMyModules();
  useWorkoutReminder(session?.athleteId);

  const items = menu.map((m) => ({
    ...m,
    mobile: ['today', 'workout', 'nutrition', 'chat'].includes(m.id),
  }));
  const subtitle = `${session?.name ?? ''}${programType ? ` · ${programType.title}` : ''}`;
  return <PanelLayout items={items} subtitle={subtitle} home="/athlete" />;
}
