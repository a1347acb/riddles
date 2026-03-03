import { useState } from "react";
import {
  ArrowLeft,
  Landmark,
  Lightbulb,
  FastForward,
  Star,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { Screen } from "../App";
import { useRandomRiddle, useGuess, useNextRiddle, useHint } from "../api/hooks";

interface Props {
  onNavigate: (screen: Screen) => void;
}

export default function GameScreen({ onNavigate }: Props) {
  const [attempt, setAttempt] = useState("");
  const [hintEnabled, setHintEnabled] = useState(false);
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);
  const [playerName] = useState("匿名玩家");

  const { data: riddleRes, isLoading, isError, error } = useRandomRiddle();
  const riddle = riddleRes?.data;

  const { data: hintRes } = useHint(riddle?.id ?? "", hintEnabled);
  const hint = hintRes?.data?.hint;

  const guessMutation = useGuess();
  const nextRiddle = useNextRiddle();

  const handleSubmit = async () => {
    if (!riddle || !attempt.trim()) return;
    try {
      const res = await guessMutation.mutateAsync({
        id: riddle.id,
        payload: { player_name: playerName, attempt: attempt.trim() },
      });
      setFeedback({
        correct: res.data.is_correct,
        message: res.data.message,
      });
      if (res.data.is_correct) {
        // 答对后 1.5 秒跳到分享页
        setTimeout(() => onNavigate("share"), 1500);
      }
    } catch (e) {
      setFeedback({ correct: false, message: "提交失败，请稍后重试" });
    }
  };

  const handleSkip = () => {
    setAttempt("");
    setFeedback(null);
    setHintEnabled(false);
    nextRiddle();
  };

  const handleHint = () => {
    if (!riddle) return;
    setHintEnabled(true);
  };

  // ─── Loading ───────────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="flex flex-col h-full items-center justify-center gap-4 bg-[#f8f6f6]">
        <Loader2 className="animate-spin text-[#da5252]" size={48} />
        <p className="text-[#da5252] font-medium">加载灯谜中…</p>
      </div>
    );
  }

  // ─── Error ─────────────────────────────────────────────────────────────────
  if (isError || !riddle) {
    return (
      <div className="flex flex-col h-full items-center justify-center gap-4 bg-[#f8f6f6] p-8 text-center">
        <AlertCircle className="text-[#da5252]" size={48} />
        <p className="font-bold text-slate-700 text-lg">加载失败</p>
        <p className="text-slate-500 text-sm">{(error as Error)?.message ?? "无法连接到后端服务"}</p>
        <button
          onClick={handleSkip}
          className="mt-2 bg-[#da5252] text-white px-6 py-3 rounded-xl font-bold"
        >
          重试
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#f8f6f6] overflow-x-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,rgba(218,82,82,0.1)_1px,transparent_0)] bg-[size:24px_24px] pointer-events-none"></div>

      <header className="flex items-center bg-white/80 backdrop-blur-md p-4 sticky top-0 z-10 border-b border-[#da5252]/10">
        <button
          onClick={() => onNavigate("home")}
          className="text-[#da5252] flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-[#da5252]/10 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex-1 text-center pr-10">
          <h2 className="text-[#da5252] text-lg font-bold leading-tight">猜灯谜</h2>
          <p className="text-xs text-[#da5252]/60 font-medium">元宵灯谜会</p>
        </div>
      </header>

      <main className="flex-1 flex flex-col p-6 w-full gap-8 z-10">
        {/* 谜面卡片 */}
        <div className="relative mt-4">
          <Landmark className="absolute -top-4 -left-4 text-[#da5252] opacity-20" size={64} />
          <Landmark className="absolute -bottom-4 -right-4 text-[#da5252] opacity-20 rotate-180" size={64} />

          <div className="bg-white rounded-xl p-8 shadow-[0_0_20px_rgba(218,82,82,0.2)] border-2 border-[#da5252]/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#da5252] to-transparent opacity-50"></div>
            <div className="flex flex-col items-center gap-6 text-center">
              <div className="bg-[#da5252]/10 text-[#da5252] px-4 py-1 rounded-full text-sm font-bold border border-[#da5252]/20">
                {riddle.category}
              </div>
              <p className="text-2xl font-bold leading-relaxed text-slate-800 whitespace-pre-line">
                {riddle.riddle}
              </p>
              <div className="w-16 h-px bg-[#da5252]/20"></div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < riddle.difficulty ? "text-[#da5252]" : "text-slate-200"}
                    fill={i < riddle.difficulty ? "currentColor" : "currentColor"}
                  />
                ))}
                <span className="text-xs text-[#da5252]/60 ml-1">难度</span>
              </div>

              {/* 提示区域 */}
              {hintEnabled && (
                <div className="w-full bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-2 text-sm text-yellow-800 font-medium">
                  💡 提示：{hint ?? "该灯谜暂无提示"}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 反馈提示 */}
        {feedback && (
          <div
            className={`rounded-xl px-4 py-3 text-center font-bold text-sm ${
              feedback.correct
                ? "bg-green-50 border border-green-200 text-green-700"
                : "bg-red-50 border border-red-200 text-red-700"
            }`}
          >
            {feedback.message}
          </div>
        )}

        {/* 输入区 */}
        <div className="flex flex-col gap-4">
          <div className="flex gap-2">
            <input
              className="flex-1 rounded-xl border border-[#da5252]/20 bg-white h-14 px-4 text-lg font-medium focus:outline-none focus:border-[#da5252] focus:ring-2 focus:ring-[#da5252]/20"
              placeholder="请输入谜底..."
              type="text"
              value={attempt}
              onChange={(e) => setAttempt(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              disabled={guessMutation.isPending || !!feedback?.correct}
            />
            <button
              onClick={handleSubmit}
              disabled={guessMutation.isPending || !attempt.trim() || !!feedback?.correct}
              className="bg-[#facc15] hover:bg-yellow-500 disabled:opacity-50 text-slate-900 font-bold px-6 rounded-xl h-14 shadow-lg transition-transform active:scale-95 flex items-center gap-2"
            >
              {guessMutation.isPending ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                "提交"
              )}
            </button>
          </div>
          <div className="flex gap-3 mt-2">
            <button
              onClick={handleHint}
              disabled={hintEnabled}
              className="flex-1 flex items-center justify-center gap-2 bg-[#da5252]/10 hover:bg-[#da5252]/20 disabled:opacity-50 text-[#da5252] font-semibold py-3 px-4 rounded-lg transition-colors border border-[#da5252]/10"
            >
              <Lightbulb size={18} />
              <span>提示</span>
            </button>
            <button
              onClick={handleSkip}
              className="flex-1 flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold py-3 px-4 rounded-lg transition-colors"
            >
              <FastForward size={18} />
              <span>换一题</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
