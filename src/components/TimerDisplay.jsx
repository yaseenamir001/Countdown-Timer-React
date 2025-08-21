import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";
import Popup from "./Popup";
import Button from "./Button";

export default function TimerDisplay({
  timeLeft,
  isPaused,
  onPauseResume,
  onRestart,
  onPopupClose,
}) {
  const [popupMessage, setPopupMessage] = useState("");
  const formatTime = (t) =>
    [Math.floor(t / 3600), Math.floor((t % 3600) / 60), t % 60]
      .map((unit) => unit.toString().padStart(2, "0"))
      .join(" : ");

  useEffect(() => {
    if (timeLeft === 0) {
      setPopupMessage("⏰ Time is completed!");
    }
  }, [timeLeft]);

  return (
    <div className="flex flex-col items-center">
      <p className="text-5xl sm:text-7xl mb-8">{formatTime(timeLeft)}</p>

      <div className="flex gap-4">
        <Button
          onClick={onPauseResume}
          className="flex items-center gap-2 px-5 py-2 bg-blue-500 hover:bg-blue-600"
        >
          {isPaused ? <Play size={20} /> : <Pause size={20} />}
        </Button>

        <Button
          onClick={onRestart}
          className="flex items-center gap-2 px-5 py-2 bg-red-500 hover:bg-red-600"
        >
          <RotateCcw size={20} />
        </Button>
      </div>
      <Popup
        message={popupMessage}
        onClose={() => {
          setPopupMessage("");
          onPopupClose?.();
        }}
      />
    </div>
  );
}
