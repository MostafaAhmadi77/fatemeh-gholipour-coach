// Chat thread, sending, read receipts and the coach's unread counts (polled).
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { chatApi } from '@/services/api';
import { CHAT_REFRESH_MS, queryKeys } from './queryKeys';

export const useChatMessages = (athleteId) =>
  useQuery({
    queryKey: queryKeys.chat(athleteId),
    queryFn: () => chatApi.list(athleteId),
    enabled: !!athleteId,
    refetchInterval: CHAT_REFRESH_MS,
  });

export function useSendMessage(athleteId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (text) => chatApi.send(athleteId, text),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.chat(athleteId) }),
  });
}

export function useMarkChatRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: chatApi.markRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.unread }),
  });
}

/** Coach only: { [athleteId]: unreadCount } */
export const useUnreadCounts = () =>
  useQuery({
    queryKey: queryKeys.unread,
    queryFn: chatApi.unread,
    refetchInterval: CHAT_REFRESH_MS,
  });
