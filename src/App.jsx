import { useState, useEffect } from "react";
import WelcomeScreen from "./components/WelcomeScreen";
import TimerSetup from "./components/TimerSetup";
import TimerDisplay from "./components/TimerDisplay";

export default function App() {
  const [time, setTime] = useState({ hours: "", minutes: "", seconds: "" });
  const [timeLeft, setTimeLeft] = useState(0);
  const [screen, setScreen] = useState("welcome");
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (screen !== "running" || timeLeft <= 0 || isPaused) return;

    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [screen, timeLeft, isPaused]);

  const handleStartTimer = () => {
    const totalSeconds =
      parseInt(time.hours || 0) * 3600 +
      parseInt(time.minutes || 0) * 60 +
      parseInt(time.seconds || 0);

    if (totalSeconds > 0) {
      setTimeLeft(totalSeconds);
      setScreen("running");
      setIsPaused(false);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
      <div className="text-center border border-gray-500 p-8 rounded-2xl shadow-lg bg-gray-800 w-[90%] max-w-[600px] sm:min-h-[270px] flex flex-col justify-center">
        {screen === "welcome" && (
          <WelcomeScreen onStart={() => setScreen("setup")} />
        )}
        {screen === "setup" && (
          <TimerSetup
            time={time}
            setTime={setTime}
            onStart={handleStartTimer}
          />
        )}
        {screen === "running" && (
          <TimerDisplay
            timeLeft={timeLeft}
            isPaused={isPaused}
            onPauseResume={() => setIsPaused((p) => !p)}
            onRestart={() => {
              setScreen("setup");
              setTimeLeft(0);
              setIsPaused(false);
            }}
            onPopupClose={() => {
              setScreen("setup");
              setTimeLeft(0);
              setIsPaused(false);
              setTime({ hours: "", minutes: "", seconds: "" });
            }}
          />
        )}
      </div>
    </div>
  );
}
