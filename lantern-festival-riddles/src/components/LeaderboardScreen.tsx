import { ArrowLeft, Share2, Medal, Loader2, CheckCircle, XCircle } from "lucide-react";
import { Screen } from "../App";
import BottomNav from "./BottomNav";
import { useRiddles } from "../api/hooks";

interface Props {
  onNavigate: (screen: Screen) => void;
}

const difficultyLabel: Record<number, string> = {
  1: "⭐",
  2: "⭐⭐",
  3: "⭐⭐⭐",
  4: "⭐⭐⭐⭐",
  5: "⭐⭐⭐⭐⭐",
};


export default function LeaderboardScreen({ onNavigate }: Props) {
  const { data: riddlesRes, isLoading, isError } = useRiddles({ page_size: 20 });
  const riddles = riddlesRes?.data ?? [];
  const pagination = riddlesRes?.pagination;

  return (
    <div className="flex flex-col h-full bg-[#f8f6f6] pb-24 overflow-y-auto">
      <div className="flex items-center p-4 justify-between sticky top-0 z-10 bg-[#f8f6f6]">
        <button
          onClick={() => onNavigate("home")}
          className="flex size-10 items-center justify-center rounded-full bg-white hover:bg-[#da5252]/10 transition-colors shadow-sm"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-lg font-bold flex-1 text-center">灯谜列表</h2>
        <button className="flex size-10 items-center justify-center rounded-full bg-white hover:bg-[#da5252]/10 transition-colors shadow-sm">
          <Share2 size={20} />
        </button>
      </div>

      {/* 统计摘要横幅 */}
      {pagination && (
        <div className="mx-4 mb-4 bg-gradient-to-r from-[#da5252] to-[#8b1e1e] text-white rounded-2xl p-4 flex items-center justify-between shadow-lg">
          <div>
            <p className="text-white/70 text-xs font-medium">共收录灯谜</p>
            <p className="text-3xl font-bold">{pagination.total}</p>
          </div>
          <Medal size={40} className="opacity-30" />
        </div>
      )}

      {/* 灯谜列表 */}
      <div className="px-4 space-y-3 flex-1">
        {isLoading && (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-[#da5252]" size={36} />
          </div>
        )}

        {isError && (
          <div className="flex flex-col items-center gap-3 py-12 text-center">
            <XCircle className="text-[#da5252]" size={36} />
            <p className="font-bold text-slate-700">无法加载灯谜列表</p>
            <p className="text-slate-500 text-sm">请确认后端服务已启动</p>
          </div>
        )}

        {!isLoading && !isError && riddles.length === 0 && (
          <div className="flex flex-col items-center gap-3 py-12 text-center">
            <CheckCircle className="text-slate-300" size={36} />
            <p className="text-slate-400 text-sm">暂无灯谜，快去添加吧！</p>
          </div>
        )}

        {riddles.map((riddle) => (
          <div key={riddle.id} className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm">
            <div className="size-10 bg-[#da5252]/10 rounded-full flex items-center justify-center text-[#da5252] shrink-0">
              <Medal size={22} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-slate-800 truncate">
                {riddle.riddle.slice(0, 20)}{riddle.riddle.length > 20 ? "…" : ""}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {riddle.category} · {difficultyLabel[riddle.difficulty] ?? ""}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs text-[#da5252] font-semibold">{difficultyLabel[riddle.difficulty]}</p>
            </div>
          </div>
        ))}
      </div>

      <BottomNav current="leaderboard" onNavigate={onNavigate} />
    </div>
  );
}
