// Athletes, the logged-in athlete ("me"), weight logging and the coach profile.
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/context/AuthContext';
import { athletesApi } from '@/services/api';
import { queryKeys } from './queryKeys';

export const useAthletes = () =>
  useQuery({ queryKey: queryKeys.athletes, queryFn: athletesApi.list });

export const useAthlete = (athleteId) =>
  useQuery({
    queryKey: queryKeys.athlete(athleteId),
    queryFn: () => athletesApi.get(athleteId),
    enabled: !!athleteId,
  });

/** For athlete pages: { athleteId, data: athlete, isLoading } */
export function useMe() {
  const { session } = useAuth();
  const athleteId = session?.athleteId;
  return { athleteId, ...useAthlete(athleteId) };
}

export function useAddWeight(athleteId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (kg) => athletesApi.addWeight(athleteId, kg),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.athletes }),
  });
}

export const useCoachProfile = () =>
  useQuery({ queryKey: queryKeys.coach, queryFn: athletesApi.coachProfile });
