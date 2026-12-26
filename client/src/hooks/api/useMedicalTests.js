// An athlete's medical tests: list, upload, delete (athlete for herself, coach for anyone).
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { medicalTestsApi } from '@/services/api';
import { queryKeys } from './queryKeys';

export const useMedicalTests = (athleteId) =>
  useQuery({
    queryKey: queryKeys.medicalTests(athleteId),
    queryFn: () => medicalTestsApi.list(athleteId),
    enabled: !!athleteId,
  });

export function useMedicalTestActions(athleteId) {
  const queryClient = useQueryClient();
  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: queryKeys.medicalTests(athleteId) });
  return {
    upload: useMutation({
      mutationFn: (test) => medicalTestsApi.create(athleteId, test),
      onSuccess: refresh,
    }),
    remove: useMutation({
      mutationFn: (testId) => medicalTestsApi.remove(athleteId, testId),
      onSuccess: refresh,
    }),
  };
}
