import { Home, Trophy, User, CheckSquare } from "lucide-react";
import { Screen } from "../App";

interface BottomNavProps {
  current: Screen;
  onNavigate: (screen: Screen) => void;
}

export default function BottomNav({ current, onNavigate }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto flex gap-2 border-t border-slate-100 bg-white/90 backdrop-blur-lg px-4 pb-6 pt-3 z-20">
      <button
        onClick={() => onNavigate("home")}
        className={`flex flex-1 flex-col items-center justify-center gap-1 transition-colors ${current === "home" ? "text-[#da5252]" : "text-slate-400 hover:text-[#da5252]"}`}
      >
        <Home
          size={24}
          className={current === "home" ? "fill-[#da5252]/20" : ""}
        />
        <p className="text-[10px] font-bold">首页</p>
      </button>
      <button
        onClick={() => onNavigate("tasks")}
        className={`flex flex-1 flex-col items-center justify-center gap-1 transition-colors ${current === "tasks" ? "text-[#da5252]" : "text-slate-400 hover:text-[#da5252]"}`}
      >
        <CheckSquare
          size={24}
          className={current === "tasks" ? "fill-[#da5252]/20" : ""}
        />
        <p className="text-[10px] font-bold">任务</p>
      </button>
      <button
        onClick={() => onNavigate("leaderboard")}
        className={`flex flex-1 flex-col items-center justify-center gap-1 transition-colors ${current === "leaderboard" ? "text-[#da5252]" : "text-slate-400 hover:text-[#da5252]"}`}
      >
        <Trophy
          size={24}
          className={current === "leaderboard" ? "fill-[#da5252]/20" : ""}
        />
        <p className="text-[10px] font-bold">排行</p>
      </button>
      <button
        onClick={() => onNavigate("profile")}
        className={`flex flex-1 flex-col items-center justify-center gap-1 transition-colors ${current === "profile" ? "text-[#da5252]" : "text-slate-400 hover:text-[#da5252]"}`}
      >
        <User
          size={24}
          className={current === "profile" ? "fill-[#da5252]/20" : ""}
        />
        <p className="text-[10px] font-bold">我的</p>
      </button>
    </div>
  );
}
