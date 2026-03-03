import { X, Share2, Medal, Clock, Loader2 } from "lucide-react";
import { Screen } from "../App";
import BottomNav from "./BottomNav";
import { useStats } from "../api/hooks";

interface Props {
  onNavigate: (screen: Screen) => void;
}

export default function HomeScreen({ onNavigate }: Props) {
  const { data: statsRes, isLoading: statsLoading } = useStats();
  const stats = statsRes?.data;

  return (
    <div className="flex flex-col h-full bg-[#f8f6f6] pb-20">
      <div className="flex items-center bg-white p-4 justify-between z-10">
        <button className="flex size-10 items-center justify-center rounded-full bg-[#da5252]/10 text-slate-900">
          <X size={20} />
        </button>
        <h2 className="text-lg font-bold">元宵猜灯谜</h2>
        <button className="flex size-10 items-center justify-center rounded-full bg-[#da5252]/10 text-slate-900">
          <Share2 size={20} />
        </button>
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-center px-6 overflow-hidden py-8">
        <div className="w-full aspect-square bg-white rounded-xl shadow-xl flex flex-col items-center justify-center p-4 relative overflow-hidden mb-8">
          <div className="absolute inset-0 bg-gradient-to-b from-[#da5252]/5 to-transparent"></div>
          <div
            className="w-full h-full bg-center bg-no-repeat bg-cover rounded-lg"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDX6gCg68IjHIn9x1RNJYvChw-fZNMIQuW1kVCyeJmGVnRKhd805jeIZUjczkmL2XJwgn6M--hCNO66cAtnJ_f-QlJlshcgwYdbyIPfaQG5n0O4uoyKkESFU8LKMBj9IIqZnda137odc5Iawn1uaRSPI13qALZTjlkedD-uBpuAfMg4BZ2nCAn0QyzYbro6fnxkDr1MEXKlBF9ttYIDxxuwwjNBnq9h1NNKXr9eie1zsk0eQnH66a-AWLDrjsNIOpkmpR4lmAQApVY")',
            }}
          />
        </div>

        <button
          onClick={() => onNavigate("game")}
          className="relative group h-24 w-24 rounded-full bg-yellow-400 border-4 border-yellow-200 shadow-[0_0_30px_rgba(250,204,21,0.5)] flex items-center justify-center hover:scale-105 transition-transform -mt-16 z-10"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-yellow-600/20 to-transparent"></div>
          <span className="text-[#da5252] text-xl font-bold leading-tight text-center px-2">
            开始
            <br />
            闯关
          </span>
        </button>
      </div>

      {/* 统计数据卡片 */}
      <div className="bg-white rounded-t-xl px-6 pt-6 pb-8 shadow-[0_-10px_20px_rgba(0,0,0,0.05)] flex-1">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">挑战统计</h3>
          <span
            onClick={() => onNavigate("leaderboard")}
            className="text-[#da5252] text-sm font-medium cursor-pointer"
          >
            排行榜 →
          </span>
        </div>

        {statsLoading ? (
          <div className="flex justify-center py-6">
            <Loader2 className="animate-spin text-[#da5252]" size={28} />
          </div>
        ) : stats ? (
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center p-3 bg-[#f8f6f6] rounded-xl border border-[#da5252]/10">
              <Medal size={20} className="text-[#da5252] mb-1" />
              <p className="text-xl font-bold text-[#da5252]">{stats.total_riddles}</p>
              <p className="text-xs text-slate-500 text-center leading-tight">灯谜总数</p>
            </div>
            <div className="flex flex-col items-center p-3 bg-[#f8f6f6] rounded-xl border border-[#da5252]/10">
              <Clock size={20} className="text-[#da5252] mb-1" />
              <p className="text-xl font-bold text-[#da5252]">{stats.total_guesses}</p>
              <p className="text-xs text-slate-500 text-center leading-tight">总猜谜次数</p>
            </div>
            <div className="flex flex-col items-center p-3 bg-[#f8f6f6] rounded-xl border border-[#da5252]/10">
              <Share2 size={20} className="text-[#da5252] mb-1" />
              <p className="text-xl font-bold text-[#da5252]">{stats.accuracy_rate}%</p>
              <p className="text-xs text-slate-500 text-center leading-tight">答题正确率</p>
            </div>
          </div>
        ) : (
          <div className="p-4 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center">
            <p className="text-slate-400 text-sm">开始闯关解锁统计</p>
          </div>
        )}
      </div>

      <BottomNav current="home" onNavigate={onNavigate} />
    </div>
  );
}
