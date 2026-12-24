// Public consultation form + the coach's inbox.
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { contactApi } from '@/services/api';
import { queryKeys } from './queryKeys';

export const useSendContact = () => useMutation({ mutationFn: contactApi.send });

export const useContactRequests = () =>
  useQuery({ queryKey: queryKeys.contact, queryFn: contactApi.list });

export function useMarkContactRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: contactApi.markRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.contact }),
  });
}
