"use client";

import { useState, useEffect } from "react";

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00"
  });

  useEffect(() => {
    const deadline = new Date("2026-11-25T08:00:00-08:00").getTime();

    const updateCountdown = () => {
      const now = Date.now();
      const diff = deadline - now;

      if (diff <= 0) {
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({
        days: String(d).padStart(2, "0"),
        hours: String(h).padStart(2, "0"),
        minutes: String(m).padStart(2, "0"),
        seconds: String(s).padStart(2, "0")
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-center gap-4 sm:gap-6 md:gap-8 mb-12">
      <div className="flex flex-col items-center">
        <div className="countdown-digit text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-brand-400 p-4 sm:p-5 lg:p-6 rounded-2xl mb-2 min-w-[80px] sm:min-w-[100px] lg:min-w-[120px] shadow-lg shadow-brand-500/10">
          {timeLeft.days}
        </div>
        <span className="text-xs font-bold tracking-widest text-brand-300 uppercase">Days</span>
      </div>
      <div className="flex flex-col items-center">
        <div className="countdown-digit text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-brand-400 p-4 sm:p-5 lg:p-6 rounded-2xl mb-2 min-w-[80px] sm:min-w-[100px] lg:min-w-[120px] shadow-lg shadow-brand-500/10">
          {timeLeft.hours}
        </div>
        <span className="text-xs font-bold tracking-widest text-brand-300 uppercase">Hours</span>
      </div>
      <div className="flex flex-col items-center">
        <div className="countdown-digit text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-brand-400 p-4 sm:p-5 lg:p-6 rounded-2xl mb-2 min-w-[80px] sm:min-w-[100px] lg:min-w-[120px] shadow-lg shadow-brand-500/10">
          {timeLeft.minutes}
        </div>
        <span className="text-xs font-bold tracking-widest text-brand-300 uppercase">Mins</span>
      </div>
      <div className="flex flex-col items-center">
        <div className="countdown-digit text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-brand-400 p-4 sm:p-5 lg:p-6 rounded-2xl mb-2 min-w-[80px] sm:min-w-[100px] lg:min-w-[120px] shadow-lg shadow-brand-500/10">
          {timeLeft.seconds}
        </div>
        <span className="text-xs font-bold tracking-widest text-brand-300 uppercase">Secs</span>
      </div>
    </div>
  );
}
