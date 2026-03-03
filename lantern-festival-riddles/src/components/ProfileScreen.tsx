import {
  ArrowLeft,
  Share2,
  Edit2,
  Wallet,
  PlusCircle,
  Gift,
  History,
  CheckCircle,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  Star,
} from "lucide-react";
import { Screen } from "../App";
import BottomNav from "./BottomNav";

interface Props {
  onNavigate: (screen: Screen) => void;
}

export default function ProfileScreen({ onNavigate }: Props) {
  return (
    <div className="flex flex-col h-full bg-[#f8f6f6] pb-24 overflow-y-auto">
      <div className="flex items-center p-4 pb-2 justify-between sticky top-0 z-10 bg-[#f8f6f6]">
        <button
          onClick={() => onNavigate("home")}
          className="flex size-10 items-center justify-center rounded-full hover:bg-[#da5252]/10 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-lg font-bold flex-1 text-center">个人中心</h2>
        <button className="flex size-10 items-center justify-center rounded-full hover:bg-[#da5252]/10 transition-colors">
          <Share2 size={24} />
        </button>
      </div>

      <div className="flex p-6">
        <div className="flex w-full flex-col gap-4 items-center">
          <div className="relative">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-32 w-32 border-4 border-[#da5252]/20 shadow-xl"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCjLdyJp-6zoOfMdcfw-Trrl3YSSIOPHf22vNP7N7C_ChOkgBOUMlrgpOP0f8noCh8e-jG9M-f6hm7K2wbInKo0e2vplIE85oPQn7zqfFkJvb1Zs4MLlxFAq4UmbK8V7hIWJlpgjIzBQGSLfApvjjZP3IPPwdUTw7sa9pfwAygGDMoWf7otoAsPagiUGsLUJ-0GzeFB2LzbSDQSpcO6aqkt8bVj1aXDN5aNJo-24sKi0CkdztCTr3Vq6664cqCLoDnixr9p9Nxz_E4")',
              }}
            />
            <div className="absolute bottom-0 right-0 bg-[#da5252] text-white rounded-full p-2 border-2 border-[#f8f6f6] flex items-center justify-center">
              <Edit2 size={14} />
            </div>
          </div>
          <div className="flex flex-col items-center justify-center">
            <p className="text-2xl font-bold">灯谜达人</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-[#da5252]/10 text-[#da5252] text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                等级 42
              </span>
              <p className="text-slate-500 text-sm font-medium">ID: 8882024</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-2">
        <div className="flex flex-col gap-2 rounded-xl p-6 bg-gradient-to-br from-[#da5252] to-[#8b1e1e] text-white shadow-lg relative overflow-hidden">
          <Wallet className="absolute -right-4 -top-4 opacity-20" size={120} />
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-1">
              <p className="text-white/80 text-sm font-medium">当前灯谜积分</p>
              <Star className="text-[#facc15]" size={20} fill="currentColor" />
            </div>
            <div className="flex items-baseline gap-2">
              <p className="text-white text-4xl font-bold">8,888</p>
              <p className="text-[#facc15] text-sm font-bold">
                +15.5% 本周增长
              </p>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white py-2 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2">
                <PlusCircle size={16} /> 充值
              </button>
              <button className="flex-1 bg-[#facc15] text-slate-900 py-2 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2">
                <Gift size={16} /> 兑换
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 flex flex-col gap-1">
        <h3 className="text-lg font-bold pb-3 px-1">账户活动</h3>

        <button className="flex items-center gap-4 p-4 rounded-xl hover:bg-[#da5252]/5 transition-colors group text-left w-full">
          <div className="bg-[#da5252]/10 text-[#da5252] p-3 rounded-xl group-hover:bg-[#da5252] group-hover:text-white transition-colors">
            <History size={24} />
          </div>
          <div className="flex flex-1 flex-col">
            <p className="font-bold">积分记录</p>
            <p className="text-slate-500 text-xs">查看最近的积分收益与支出</p>
          </div>
          <ChevronRight className="text-slate-400" size={20} />
        </button>

        <button
          onClick={() => onNavigate("tasks")}
          className="flex items-center gap-4 p-4 rounded-xl hover:bg-[#da5252]/5 transition-colors group text-left w-full"
        >
          <div className="bg-[#da5252]/10 text-[#da5252] p-3 rounded-xl group-hover:bg-[#da5252] group-hover:text-white transition-colors">
            <CheckCircle size={24} />
          </div>
          <div className="flex flex-1 flex-col">
            <div className="flex items-center gap-2">
              <p className="font-bold">每日任务</p>
              <span className="bg-orange-100 text-orange-700 text-[10px] font-bold px-1.5 py-0.5 rounded">
                3 个新任务
              </span>
            </div>
            <p className="text-slate-500 text-xs">完成任务赚取更多积分</p>
          </div>
          <ChevronRight className="text-slate-400" size={20} />
        </button>

        <div className="h-px bg-slate-200 my-2 mx-4"></div>

        <h3 className="text-lg font-bold pt-4 pb-3 px-1">系统设置</h3>

        <button className="flex items-center gap-4 p-4 rounded-xl hover:bg-[#da5252]/5 transition-colors group text-left w-full">
          <div className="bg-[#da5252]/10 text-[#da5252] p-3 rounded-xl group-hover:bg-[#da5252] group-hover:text-white transition-colors">
            <Settings size={24} />
          </div>
          <div className="flex flex-1 flex-col">
            <p className="font-bold">设置</p>
            <p className="text-slate-500 text-xs">隐私、通知与账户管理</p>
          </div>
          <ChevronRight className="text-slate-400" size={20} />
        </button>

        <button className="flex items-center gap-4 p-4 rounded-xl hover:bg-[#da5252]/5 transition-colors group text-left w-full">
          <div className="bg-[#da5252]/10 text-[#da5252] p-3 rounded-xl group-hover:bg-[#da5252] group-hover:text-white transition-colors">
            <HelpCircle size={24} />
          </div>
          <div className="flex flex-1 flex-col">
            <p className="font-bold">帮助与支持</p>
            <p className="text-slate-500 text-xs">常见问题与客户服务</p>
          </div>
          <ChevronRight className="text-slate-400" size={20} />
        </button>

        <button className="mt-4 flex items-center justify-center gap-2 p-4 text-[#da5252] font-bold hover:bg-[#da5252]/5 rounded-xl transition-colors">
          <LogOut size={20} /> 退出登录
        </button>
      </div>

      <BottomNav current="profile" onNavigate={onNavigate} />
    </div>
  );
}
