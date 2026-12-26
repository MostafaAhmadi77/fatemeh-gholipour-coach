// AI coach assistant: status (demo or real AI), request history, one request, actions, "what it learned".
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { assistantApi } from '@/services/api';
import { queryKeys } from './queryKeys';

export const useAssistantStatus = () =>
  useQuery({
    queryKey: queryKeys.assistantStatus,
    queryFn: assistantApi.status,
    staleTime: 60_000,
  });

export const useAssistantRequests = (athleteId) =>
  useQuery({
    queryKey: queryKeys.assistantRequests(athleteId),
    queryFn: () => assistantApi.list(athleteId),
    enabled: !!athleteId,
  });

export const useAssistantRequest = (id) =>
  useQuery({
    queryKey: queryKeys.assistantRequest(id),
    queryFn: () => assistantApi.get(id),
    enabled: !!id,
  });

export const useAssistantLearned = () =>
  useQuery({ queryKey: queryKeys.assistantLearned, queryFn: assistantApi.learned });

/**
 * All write actions. Every one refreshes history + "learned"; approve also refreshes the
 * athlete's program and chat (the program is sent through the regular program flow).
 */
export function useAssistantActions(athleteId) {
  const queryClient = useQueryClient();
  const refresh = (request) => {
    if (request?.id) queryClient.setQueryData(queryKeys.assistantRequest(request.id), request);
    queryClient.invalidateQueries({ queryKey: ['assistant', 'requests'] });
    queryClient.invalidateQueries({ queryKey: queryKeys.assistantLearned });
  };

  const create = useMutation({ mutationFn: assistantApi.create, onSuccess: refresh });
  const revise = useMutation({
    mutationFn: ({ id, comment }) => assistantApi.revise(id, comment),
    onSuccess: refresh,
  });
  const reject = useMutation({
    mutationFn: ({ id, comment }) => assistantApi.reject(id, comment),
    onSuccess: refresh,
  });
  const rate = useMutation({
    mutationFn: ({ id, ...body }) => assistantApi.rate(id, body),
    onSuccess: refresh,
  });
  const approve = useMutation({
    mutationFn: ({ id, ...body }) => assistantApi.approve(id, body),
    onSuccess: ({ request }) => {
      refresh(request);
      queryClient.invalidateQueries({ queryKey: queryKeys.program(athleteId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.chat(athleteId) });
    },
  });
  return { create, revise, reject, rate, approve };
}

export function useSaveStyleGuide() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: assistantApi.saveStyleGuide,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.assistantLearned }),
  });
}
