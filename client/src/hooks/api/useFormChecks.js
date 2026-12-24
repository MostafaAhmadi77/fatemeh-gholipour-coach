// Camera form-check reports.
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { formChecksApi } from '@/services/api';
import { queryKeys } from './queryKeys';

export const useFormChecks = (athleteId) =>
  useQuery({
    queryKey: queryKeys.formChecks(athleteId),
    queryFn: () => formChecksApi.list(athleteId),
    enabled: !!athleteId,
  });

export function useSaveFormCheck(athleteId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (report) => formChecksApi.create(athleteId, report),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.formChecks(athleteId) }),
  });
}
