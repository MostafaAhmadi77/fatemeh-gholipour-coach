// Exercise library + per-athlete 3D move variants.
import { useCallback, useMemo } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { movesApi, variantsApi } from '@/services/api';
import { queryKeys } from './queryKeys';

/** { moves, byId(id), isLoading } — byId never returns undefined. */
export function useMoves() {
  const query = useQuery({ queryKey: queryKeys.moves, queryFn: movesApi.list, staleTime: 60_000 });
  const moves = useMemo(() => query.data ?? [], [query.data]);
  const byId = useCallback(
    (id) => moves.find((m) => m.id === id) ?? { id, name: id, muscle: '', cue: '' },
    [moves],
  );
  return { moves, byId, isLoading: query.isLoading };
}

export function useCreateMove() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: movesApi.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.moves }),
  });
}

export function useDeleteMove() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: movesApi.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.moves }),
  });
}

export const useVariants = (athleteId) =>
  useQuery({
    queryKey: queryKeys.variants(athleteId),
    queryFn: () => variantsApi.list(athleteId),
    enabled: !!athleteId,
  });

export function useSaveVariant(athleteId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ moveId, variant }) => variantsApi.save(athleteId, moveId, variant),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.variants(athleteId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.chat(athleteId) }); // server posts a chat note
    },
  });
}
