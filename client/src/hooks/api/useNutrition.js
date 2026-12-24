// Nutrition plans.
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { nutritionApi } from '@/services/api';
import { queryKeys } from './queryKeys';

export const useNutrition = (athleteId) =>
  useQuery({
    queryKey: queryKeys.nutrition(athleteId),
    queryFn: () => nutritionApi.get(athleteId),
    enabled: !!athleteId,
  });

export function useSendNutrition(athleteId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (plan) => nutritionApi.send(athleteId, plan),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.nutrition(athleteId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.chat(athleteId) });
    },
  });
}
