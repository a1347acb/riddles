import { useState, useEffect } from "react";
import SplashScreen from "./components/SplashScreen";
import HomeScreen from "./components/HomeScreen";
import GameScreen from "./components/GameScreen";
import ProfileScreen from "./components/ProfileScreen";
import LeaderboardScreen from "./components/LeaderboardScreen";
import ShareScreen from "./components/ShareScreen";
import TasksScreen from "./components/TasksScreen";

export type Screen =
  | "splash"
  | "home"
  | "game"
  | "profile"
  | "leaderboard"
  | "share"
  | "tasks";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");

  useEffect(() => {
    if (currentScreen === "splash") {
      const timer = setTimeout(() => {
        setCurrentScreen("home");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  return (
    <div className="w-full min-h-screen bg-[#f8f6f6] text-slate-900 font-sans flex justify-center">
      <div className="w-full max-w-md bg-white min-h-screen relative shadow-2xl overflow-hidden flex flex-col">
        {currentScreen === "splash" && (
          <SplashScreen onComplete={() => setCurrentScreen("home")} />
        )}
        {currentScreen === "home" && (
          <HomeScreen onNavigate={setCurrentScreen} />
        )}
        {currentScreen === "game" && (
          <GameScreen onNavigate={setCurrentScreen} />
        )}
        {currentScreen === "profile" && (
          <ProfileScreen onNavigate={setCurrentScreen} />
        )}
        {currentScreen === "leaderboard" && (
          <LeaderboardScreen onNavigate={setCurrentScreen} />
        )}
        {currentScreen === "share" && (
          <ShareScreen onNavigate={setCurrentScreen} />
        )}
        {currentScreen === "tasks" && (
          <TasksScreen onNavigate={setCurrentScreen} />
        )}
      </div>
    </div>
  );
}
