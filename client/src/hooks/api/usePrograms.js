// Workout programs.
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { programsApi } from '@/services/api';
import { queryKeys } from './queryKeys';

export const useProgram = (athleteId) =>
  useQuery({
    queryKey: queryKeys.program(athleteId),
    queryFn: () => programsApi.get(athleteId),
    enabled: !!athleteId,
  });

export function useSendProgram(athleteId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (program) => programsApi.send(athleteId, program),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.program(athleteId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.chat(athleteId) });
    },
  });
}

/** Athlete panel: { workout: { day, index, isToday } | null, program } */
export const useTodayWorkout = (athleteId) =>
  useQuery({
    queryKey: [...queryKeys.program(athleteId), 'today'],
    queryFn: programsApi.today,
    enabled: !!athleteId,
  });
