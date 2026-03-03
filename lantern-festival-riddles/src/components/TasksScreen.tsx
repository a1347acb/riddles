import {
  ArrowLeft,
  Landmark,
  Calendar,
  HelpCircle,
  Share2,
  PlaySquare,
  Plus,
} from "lucide-react";
import { Screen } from "../App";
import BottomNav from "./BottomNav";

interface Props {
  onNavigate: (screen: Screen) => void;
}

export default function TasksScreen({ onNavigate }: Props) {
  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#f8f6f6] to-[#fcd34d]/20 pb-24 overflow-y-auto relative">
      <div className="flex items-center p-4 justify-between sticky top-0 z-10 bg-white/50 backdrop-blur-md">
        <button
          onClick={() => onNavigate("home")}
          className="flex size-10 items-center justify-center rounded-full bg-white hover:bg-[#da5252]/10 transition-colors shadow-sm text-[#da5252]"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-lg font-bold flex-1 text-center">每日任务</h2>
        <div className="w-10"></div>
      </div>

      <div className="px-4 py-6">
        <div className="bg-[#da5252] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden mb-8">
          <Landmark
            className="absolute right-4 top-1/2 -translate-y-1/2 opacity-20"
            size={120}
          />
          <div className="relative z-10">
            <p className="text-white/80 text-sm mb-2">当前总积分</p>
            <div className="flex items-center gap-3 mb-4">
              <p className="text-5xl font-bold">2,500</p>
              <div className="bg-[#facc15] text-[#da5252] rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg">
                $
              </div>
            </div>
            <div className="inline-flex items-center gap-1 bg-white/20 rounded-full px-3 py-1 text-sm">
              <span className="text-white">↗ 今日获得 +450</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4 px-2">
          <h3 className="text-xl font-bold">任务列表</h3>
          <span className="text-slate-400 text-xs">每日 00:00 重置</span>
        </div>

        <div className="space-y-4">
          {/* Task 1 */}
          <div className="bg-white rounded-3xl p-4 flex items-center gap-4 shadow-sm border-2 border-[#facc15]">
            <div className="bg-[#facc15]/10 p-4 rounded-2xl text-[#facc15]">
              <Calendar size={28} />
            </div>
            <div className="flex-1">
              <p className="font-bold text-lg">每日签到</p>
              <p className="text-[#da5252] text-sm font-bold flex items-center gap-1">
                <Plus size={14} /> 1000 积分
              </p>
            </div>
            <button className="bg-[#da5252] text-white font-bold py-2 px-6 rounded-full shadow-md">
              签到
            </button>
          </div>

          {/* Task 2 */}
          <div className="bg-white rounded-3xl p-4 flex items-center gap-4 shadow-sm">
            <div className="bg-[#da5252]/10 p-4 rounded-2xl text-[#da5252]">
              <HelpCircle size={28} />
            </div>
            <div className="flex-1">
              <p className="font-bold text-lg">完成3个谜题</p>
              <div className="w-full bg-slate-100 h-2 rounded-full mt-2 mb-1">
                <div className="bg-[#da5252] h-full rounded-full w-2/3"></div>
              </div>
              <p className="text-slate-400 text-xs">进度: 2/3</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <p className="text-[#da5252] text-sm font-bold">+500 积分</p>
              <button className="border-2 border-[#da5252] text-[#da5252] font-bold py-1.5 px-4 rounded-full text-sm">
                去完成
              </button>
            </div>
          </div>

          {/* Task 3 */}
          <div className="bg-white rounded-3xl p-4 flex items-center gap-4 shadow-sm">
            <div className="bg-[#da5252]/10 p-4 rounded-2xl text-[#da5252]">
              <Share2 size={28} />
            </div>
            <div className="flex-1">
              <p className="font-bold text-lg">分享给好友</p>
              <p className="text-slate-400 text-xs mt-1">今日首次分享</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <p className="text-[#da5252] text-sm font-bold">+200 积分</p>
              <button className="border-2 border-[#da5252] text-[#da5252] font-bold py-1.5 px-4 rounded-full text-sm">
                去分享
              </button>
            </div>
          </div>

          {/* Task 4 */}
          <div className="bg-white rounded-3xl p-4 flex items-center gap-4 shadow-sm">
            <div className="bg-[#da5252]/10 p-4 rounded-2xl text-[#da5252]">
              <PlaySquare size={28} />
            </div>
            <div className="flex-1">
              <p className="font-bold text-lg">观看广告</p>
              <p className="text-slate-400 text-xs mt-1">获取双倍奖励机会</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <p className="text-[#da5252] text-sm font-bold">+300 积分</p>
              <button className="border-2 border-[#da5252] text-[#da5252] font-bold py-1.5 px-4 rounded-full text-sm">
                去观看
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30">
        <button
          onClick={() => onNavigate("game")}
          className="bg-[#da5252] text-white rounded-full p-4 shadow-[0_0_20px_rgba(218,82,82,0.5)] border-4 border-white hover:scale-105 transition-transform"
        >
          <Plus size={32} />
        </button>
      </div>

      <BottomNav current="tasks" onNavigate={onNavigate} />
    </div>
  );
}
