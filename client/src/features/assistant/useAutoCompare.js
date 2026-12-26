// Asks the server for the AI comparison once when a version only has the quick name-based one
// (generation took too long to fit it in the same request). Failure keeps the quick comparison.
import { useEffect, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/hooks/api/queryKeys';
import { assistantApi } from '@/services/api';

export function useAutoCompare(request) {
  const queryClient = useQueryClient();
  const latest = request.versions.at(-1);
  const comparison = latest?.comparison;
  const needed =
    latest?.mode === 'ai' &&
    comparison?.hasDraft &&
    comparison.source === 'fallback' &&
    !comparison.aiTried;
  const tried = useRef(new Set());
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!needed || tried.current.has(latest.id)) return;
    tried.current.add(latest.id);
    setRunning(true);
    assistantApi
      .compare(request.id)
      .then((updated) => queryClient.setQueryData(queryKeys.assistantRequest(request.id), updated))
      .catch(() => {})
      .finally(() => setRunning(false));
  }, [needed, latest?.id, request.id, queryClient]);

  return running;
}
