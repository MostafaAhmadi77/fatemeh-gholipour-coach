// The logged-in athlete's dashboard modules + program type (personalization).
//   const { has, menu, programType } = useMyModules();  has('nutrition') -> true/false
import { athleteModules } from '@/data/athleteModules';
import { useMe } from '@/hooks/api/useAthletes';
import { useCatalog } from '@/hooks/api/useCatalog';

export function useMyModules() {
  const { data: athlete, isLoading } = useMe();
  const { programTypes } = useCatalog();
  const enabled = athlete?.modules ?? [];
  const has = (id) => athleteModules.find((m) => m.id === id)?.always || enabled.includes(id);

  return {
    isLoading,
    has,
    menu: athleteModules.filter((m) => has(m.id)),
    programType: programTypes.find((p) => p.id === athlete?.programTypeId) ?? null,
  };
}
