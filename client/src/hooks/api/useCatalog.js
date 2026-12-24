// The public catalog from the API. Until it loads (or if the API is down) the defaults from
// data/catalog are shown, so public pages never appear empty.
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { assessments, courses, programTypes } from '@/data/catalog';
import { catalogApi } from '@/services/api';
import { queryKeys } from './queryKeys';

const DEFAULT_CATALOG = { courses, programTypes, assessments };

export function useCatalog() {
  const query = useQuery({
    queryKey: queryKeys.catalog,
    queryFn: catalogApi.get,
    staleTime: 60_000,
    placeholderData: DEFAULT_CATALOG,
  });
  return { ...(query.data ?? DEFAULT_CATALOG), isLoading: query.isLoading };
}

/** Coach: save or delete one item. kind = 'courses' | 'programTypes' */
export function useCatalogEditor(kind) {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: queryKeys.catalog });
  return {
    save: useMutation({ mutationFn: (item) => catalogApi.save(kind, item), onSuccess: refresh }),
    remove: useMutation({ mutationFn: (id) => catalogApi.remove(kind, id), onSuccess: refresh }),
  };
}
