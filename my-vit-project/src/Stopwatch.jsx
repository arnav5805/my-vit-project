import { useState, useRef, useEffect } from "react";

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  const start = () => {
    if (!isRunning) setIsRunning(true);
  };

  const stop = () => {
    setIsRunning(false);
  };

  const reset = () => {
    setIsRunning(false);
    setTime(0);
  };

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const formatTime = () => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}:${String(milliseconds).padStart(2, "0")}`;
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800">
      <div className="flex flex-col items-center p-10 rounded-3xl backdrop-blur-lg bg-white/5 shadow-2xl border border-white/10">

        <div className="text-6xl font-mono mb-8 text-white px-12 py-6 rounded-2xl bg-black/40 shadow-lg 
                        hover:scale-105 transition-transform duration-200">
          {formatTime()}
        </div>

        <div className="flex gap-6">
          <button
            onClick={start}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl shadow-lg 
                       transition-all duration-200 hover:scale-110 active:scale-95"
          >
            Start
          </button>
          <button
            onClick={stop}
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-xl shadow-lg 
                       transition-all duration-200 hover:scale-110 active:scale-95"
          >
            Stop
          </button>
          <button
            onClick={reset}
            className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-xl shadow-lg 
                       transition-all duration-200 hover:scale-110 active:scale-95"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
