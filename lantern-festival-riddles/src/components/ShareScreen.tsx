import { X, MoreHorizontal, Medal, Share, Download, PartyPopper } from "lucide-react";
import { Screen } from "../App";
import { useStats } from "../api/hooks";

interface Props {
  onNavigate: (screen: Screen) => void;
  /** 从 GameScreen 传过来的答题结果（可选，无则展示汇总stats） */
  lastAnswer?: string;
  lastRiddle?: string;
}

export default function ShareScreen({ onNavigate, lastAnswer, lastRiddle }: Props) {
  const { data: statsRes } = useStats();
  const stats = statsRes?.data;

  return (
    <div className="flex flex-col h-full bg-[#f8f6f6] overflow-y-auto pb-6">
      <nav className="flex items-center bg-white p-4 border-b border-[#da5252]/10 justify-between sticky top-0 z-10">
        <button
          onClick={() => onNavigate("home")}
          className="flex size-10 items-center justify-center rounded-full bg-[#da5252]/10 text-slate-900"
        >
          <X size={20} />
        </button>
        <h2 className="text-lg font-bold">分享成就</h2>
        <button className="flex size-10 items-center justify-center rounded-full bg-[#da5252]/10 text-slate-900">
          <MoreHorizontal size={20} />
        </button>
      </nav>

      <main className="flex-1 p-6 flex flex-col items-center">
        <div className="w-full max-w-sm bg-[#da5252] rounded-xl shadow-2xl overflow-hidden border-4 border-yellow-400 relative">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-10 left-[-20px] w-24 h-32 bg-yellow-400 rounded-b-full"></div>
            <div className="absolute top-5 right-[-10px] w-16 h-24 bg-yellow-400 rounded-b-full"></div>
            <div className="absolute bottom-20 left-5 w-20 h-20 border-2 border-yellow-400 rounded-full opacity-20"></div>
          </div>

          <div className="p-8 flex flex-col items-center text-center space-y-6 relative z-10">
            <div className="size-24 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg border-4 border-yellow-200">
              {lastAnswer ? (
                <PartyPopper className="text-[#da5252]" size={44} />
              ) : (
                <Medal className="text-[#da5252]" size={48} fill="currentColor" />
              )}
            </div>

            <div className="space-y-2">
              <p className="text-yellow-200 font-bold tracking-widest uppercase text-sm">
                🎉 答对啦！
              </p>
              <h1 className="text-white text-3xl font-extrabold leading-tight">
                元宵猜灯谜挑战
              </h1>
              {lastRiddle && (
                <p className="text-white/70 text-sm italic">"{lastRiddle.slice(0, 18)}{lastRiddle.length > 18 ? "…" : ""}"</p>
              )}
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 w-full border border-white/20 flex flex-col gap-3">
              {lastAnswer && (
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-white/80">谜底</span>
                  <span className="text-yellow-400 text-xl font-bold">「{lastAnswer}」</span>
                </div>
              )}
              {stats && (
                <>
                  <div className="flex justify-between items-center">
                    <span className="text-white/80">总答题次数</span>
                    <span className="text-yellow-400 text-xl font-bold">{stats.total_guesses}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/80">正确率</span>
                    <span className="text-yellow-400 text-xl font-bold">{stats.accuracy_rate}%</span>
                  </div>
                </>
              )}
            </div>

            <p className="text-white/90 text-sm font-medium">
              "我已挑战{stats?.total_riddles ?? "N"}道灯谜，快来猜猜你能答对几道！"
            </p>
          </div>

          <div className="bg-black/20 p-4 text-center">
            <p className="text-yellow-400/80 text-xs font-medium">
              Powered by 元宵猜灯谜工作室
            </p>
          </div>
        </div>

        <div className="mt-8 w-full max-w-sm space-y-4">
          <button
            onClick={() => onNavigate("game")}
            className="w-full bg-[#facc15] hover:bg-yellow-500 text-slate-900 font-bold py-4 rounded-full shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95"
          >
            🎯 继续挑战
          </button>
          <button className="w-full bg-[#da5252] hover:bg-[#da5252]/90 text-white font-bold py-4 rounded-full shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95">
            <Share size={20} /> 分享到朋友圈
          </button>
          <button className="w-full bg-white border-2 border-[#da5252]/30 text-[#da5252] font-bold py-4 rounded-full flex items-center justify-center gap-2">
            <Download size={20} /> 保存图片
          </button>
        </div>
      </main>
    </div>
  );
}
