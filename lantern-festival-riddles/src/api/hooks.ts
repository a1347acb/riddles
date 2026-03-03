import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
} from "@tanstack/react-query";
import { api, type RiddleListParams, type GuessPayload } from "./client";

// ─── Query Keys ───────────────────────────────────────────────────────────────

export const queryKeys = {
  riddles: (params?: RiddleListParams) => ["riddles", params] as const,
  randomRiddle: () => ["riddles", "random"] as const,
  riddle: (id: string) => ["riddles", id] as const,
  hint: (id: string) => ["riddles", id, "hint"] as const,
  stats: () => ["stats"] as const,
};

// ─── Queries ──────────────────────────────────────────────────────────────────

/** 获取灯谜列表 */
export function useRiddles(params?: RiddleListParams) {
  return useQuery({
    queryKey: queryKeys.riddles(params),
    queryFn: () => api.getRiddles(params),
  });
}

/** 随机获取灯谜 */
export function useRandomRiddle(
  options?: Partial<
    UseQueryOptions<Awaited<ReturnType<typeof api.getRandomRiddle>>>
  >,
) {
  return useQuery({
    queryKey: queryKeys.randomRiddle(),
    queryFn: api.getRandomRiddle,
    staleTime: 0, // 每次进入游戏都重新拉取
    ...options,
  });
}

/** 获取指定灯谜 */
export function useRiddle(id: string) {
  return useQuery({
    queryKey: queryKeys.riddle(id),
    queryFn: () => api.getRiddle(id),
    enabled: !!id,
  });
}

/** 获取提示（懒加载，仅在 enabled=true 时触发） */
export function useHint(id: string, enabled: boolean) {
  return useQuery({
    queryKey: queryKeys.hint(id),
    queryFn: () => api.getHint(id),
    enabled: !!id && enabled,
    staleTime: Infinity, // 提示内容不变
  });
}

/** 获取统计数据 */
export function useStats() {
  return useQuery({
    queryKey: queryKeys.stats(),
    queryFn: api.getStats,
    staleTime: 30_000,
  });
}

// ─── Mutations ────────────────────────────────────────────────────────────────

/** 提交猜谜答案 */
export function useGuess() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: GuessPayload }) =>
      api.guess(id, payload),
    onSuccess: () => {
      // 答题后使统计数据失效，触发重新拉取
      queryClient.invalidateQueries({ queryKey: queryKeys.stats() });
    },
  });
}

/** 刷新：获取新的随机灯谜 */
export function useNextRiddle() {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.randomRiddle() });
  };
}
