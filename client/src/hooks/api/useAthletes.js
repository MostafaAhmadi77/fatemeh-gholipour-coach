// Athletes, the logged-in athlete ("me"), weight logging, coach edits and the coach profile.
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

/** Coach: change an athlete's program type / dashboard modules. */
export function useUpdateAthlete(athleteId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (changes) => athletesApi.update(athleteId, changes),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.athletes }),
  });
}

/** Coach: set a new password for an athlete. */
export const useResetAthletePassword = (athleteId) =>
  useMutation({ mutationFn: (password) => athletesApi.resetPassword(athleteId, password) });

/** Coach: delete an athlete (and all their data). */
export function useDeleteAthlete(athleteId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => athletesApi.remove(athleteId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.athletes }),
  });
}

/** Coach: add a new athlete account. */
export function useAddAthlete() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: athletesApi.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.athletes }),
  });
}
