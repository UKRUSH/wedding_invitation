"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { wedding } from "@/lib/wedding-data";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(): TimeLeft {
  const diff = new Date(wedding.weddingDateISO).getTime() - Date.now();
  const clamped = Math.max(0, diff);
  return {
    days: Math.floor(clamped / (1000 * 60 * 60 * 24)),
    hours: Math.floor((clamped / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((clamped / (1000 * 60)) % 60),
    seconds: Math.floor((clamped / 1000) % 60),
  };
}

const units: { key: keyof TimeLeft; label: string }[] = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft);

  useEffect(() => {
    const interval = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
      {units.map((unit, i) => (
        <motion.div
          key={unit.key}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.12, duration: 0.6, ease: "easeOut" }}
          whileHover={{ y: -4, scale: 1.03 }}
          className="glass-panel rounded-2xl w-20 sm:w-28 py-5 sm:py-7 flex flex-col items-center transition-shadow duration-500 hover:shadow-[0_16px_32px_rgba(177,106,116,0.22)]"
        >
          <span
            suppressHydrationWarning
            className="font-display text-3xl sm:text-5xl text-rose-deep tabular-nums"
          >
            {String(timeLeft[unit.key]).padStart(2, "0")}
          </span>
          <span className="mt-2 text-[10px] sm:text-xs tracking-[0.25em] uppercase font-body text-ink-soft">
            {unit.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
