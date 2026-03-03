import { Cloud, Lightbulb } from "lucide-react";

export default function SplashScreen({
  onComplete,
}: {
  onComplete: () => void;
}) {
  return (
    <div
      className="relative flex h-full w-full flex-col bg-[#da5252] overflow-hidden items-center justify-between p-8 flex-1 cursor-pointer"
      onClick={onComplete}
    >
      <div className="absolute inset-0 opacity-40 pointer-events-none bg-[radial-gradient(circle_at_20%_30%,rgba(244,196,48,0.1)_0%,transparent_20%),radial-gradient(circle_at_80%_70%,rgba(244,196,48,0.1)_0%,transparent_20%)]"></div>

      <div className="flex justify-between w-full max-w-md absolute top-[-20px] px-6">
        <div className="flex flex-col items-center">
          <div className="w-1 h-12 bg-[#facc15]/40"></div>
          <Lightbulb className="text-[#facc15]" size={32} />
        </div>
        <div className="flex flex-col items-center mt-8">
          <div className="w-1 h-16 bg-[#facc15]/40"></div>
          <Lightbulb className="text-[#facc15]" size={48} />
        </div>
        <div className="flex flex-col items-center">
          <div className="w-1 h-10 bg-[#facc15]/40"></div>
          <Lightbulb className="text-[#facc15]" size={32} />
        </div>
      </div>

      <div className="flex flex-col items-center justify-center flex-1 z-10 w-full mt-20">
        <div className="relative mb-8">
          <div className="w-64 h-64 rounded-full bg-[#facc15]/20 flex items-center justify-center border-4 border-[#facc15]/30">
            <div
              className="w-56 h-56 rounded-full bg-[#da5252] flex items-center justify-center shadow-2xl overflow-hidden bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD8x_0XE8GnqxZK5qBMMFvT7pD8uLXa00_umtTdrYh1HSg4HyjQ8XI3UMCzp-hQRwGkiAmgXg6ZcOv3o8BG70Q-890g4NOUnxO_DNryvldXXUmYCoS-2foO_jEprVL2wUIEu2tUYPPjyUKRveP0QYDHB_P6F6J-VhRbSJczM9SxFqSZ-rUufP3jzlK8FNeflJeOjIRE3ofXxEAIKyy46ifFNIi-VV6Gdul_gkBo6C1vNIRF0l9ZBowpc0kUs9YGe17rjx0XauxAS8o')",
              }}
            />
          </div>
          <Cloud
            className="absolute -top-4 -right-4 text-[#facc15] opacity-80"
            size={40}
            fill="currentColor"
          />
          <Cloud
            className="absolute -bottom-4 -left-4 text-[#facc15] opacity-80"
            size={40}
            fill="currentColor"
          />
        </div>

        <div className="text-center">
          <h1 className="text-white text-6xl font-bold tracking-widest mb-2 drop-shadow-md">
            喜乐灯会
          </h1>
          <p className="text-[#facc15]/90 text-sm font-medium tracking-[0.5em] uppercase">
            Lantern Festival Joy
          </p>
        </div>
      </div>

      <div className="w-full max-w-sm z-10 mb-12">
        <div className="flex flex-col gap-4">
          <div className="flex items-end justify-between px-2">
            <div className="flex flex-col">
              <p className="text-white/80 text-xs font-normal mb-1">
                🏮 瑞气盈门 · 喜庆祥和
              </p>
              <p className="text-white text-lg font-medium leading-none">
                资源加载中...
              </p>
            </div>
            <p className="text-[#facc15] text-xl font-bold leading-none">75%</p>
          </div>
          <div className="relative h-4 w-full bg-black/20 rounded-full p-1">
            <div className="h-full bg-gradient-to-r from-[#facc15]/60 to-[#facc15] rounded-full relative w-[75%]">
              <div className="absolute right-[-12px] top-1/2 -translate-y-1/2 flex items-center justify-center">
                <div className="bg-[#da5252] p-1 rounded-full border-2 border-[#facc15] shadow-lg">
                  <Lightbulb
                    className="text-[#facc15]"
                    size={12}
                    fill="currentColor"
                  />
                </div>
              </div>
            </div>
          </div>
          <p className="text-white/60 text-center text-xs mt-2 italic">
            正在为您点亮元宵佳节的灯火
          </p>
        </div>
      </div>
    </div>
  );
}
