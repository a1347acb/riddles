// API 基础 URL，开发时代理到 Rust 后端
const BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string) || "http://localhost:3000";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: "请求失败" }));
    throw new Error(err.message || `HTTP ${res.status}`);
  }
  return res.json();
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface RiddlePublic {
  id: string;
  riddle: string;
  category: string;
  difficulty: number;
  created_at: string;
}

export interface RiddleListResponse {
  success: boolean;
  data: RiddlePublic[];
  pagination: { total: number; page: number; page_size: number };
}

export interface SingleRiddleResponse {
  success: boolean;
  data: RiddlePublic;
}

export interface GuessResult {
  is_correct: boolean;
  message: string;
  answer: string | null;
  session_id: string;
}

export interface GuessResponse {
  success: boolean;
  data: GuessResult;
}

export interface HintResponse {
  success: boolean;
  data: { hint: string | null };
  message?: string;
}

export interface StatsResponse {
  success: boolean;
  data: {
    total_riddles: number;
    total_guesses: number;
    correct_guesses: number;
    accuracy_rate: number;
  };
}

export interface CreateRiddlePayload {
  riddle: string;
  answer: string;
  hint?: string;
  category?: string;
  difficulty?: number;
}

export interface GuessPayload {
  player_name?: string;
  attempt: string;
}

export interface RiddleListParams {
  category?: string;
  difficulty?: number;
  page?: number;
  page_size?: number;
}

// ─── API Functions ────────────────────────────────────────────────────────────

export const api = {
  /** 获取灯谜列表 */
  getRiddles: (params?: RiddleListParams): Promise<RiddleListResponse> => {
    const qs = new URLSearchParams();
    if (params?.category) qs.set("category", params.category);
    if (params?.difficulty) qs.set("difficulty", String(params.difficulty));
    if (params?.page) qs.set("page", String(params.page));
    if (params?.page_size) qs.set("page_size", String(params.page_size));
    const query = qs.toString() ? `?${qs.toString()}` : "";
    return request<RiddleListResponse>(`/api/riddles${query}`);
  },

  /** 随机获取灯谜 */
  getRandomRiddle: (): Promise<SingleRiddleResponse> =>
    request<SingleRiddleResponse>("/api/riddles/random"),

  /** 获取指定灯谜 */
  getRiddle: (id: string): Promise<SingleRiddleResponse> =>
    request<SingleRiddleResponse>(`/api/riddles/${id}`),

  /** 获取提示 */
  getHint: (id: string): Promise<HintResponse> =>
    request<HintResponse>(`/api/riddles/${id}/hint`),

  /** 提交猜谜 */
  guess: (id: string, payload: GuessPayload): Promise<GuessResponse> =>
    request<GuessResponse>(`/api/riddles/${id}/guess`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  /** 获取统计 */
  getStats: (): Promise<StatsResponse> => request<StatsResponse>("/api/stats"),

  /** 创建灯谜（管理员） */
  createRiddle: (payload: CreateRiddlePayload) =>
    request("/api/riddles", { method: "POST", body: JSON.stringify(payload) }),
};
