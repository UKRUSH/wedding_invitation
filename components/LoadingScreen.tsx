"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { wedding } from "@/lib/wedding-data";

const monogram = `${wedding.groom[0]}&${wedding.bride[0]}`;

export default function LoadingScreen({
  onFinish,
}: {
  onFinish: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.max(1, (100 - prev) / 18);
      });
    }, 101);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => {
        setVisible(false);
        setTimeout(onFinish, 900);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [progress, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1a0f0a] overflow-hidden"
        >
          {/* cinematic background video */}
          <motion.video
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.92 }}
            transition={{ duration: 1.2 }}
            src="/Gif/PixVerse_V6_Image_Text_1080P_upscaled.mp4"
            poster="/Gif/loading-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />

          {/* soft vignette so the golden ring, monogram and text read clearly over any scene in the clip */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 65% at 50% 50%, transparent 35%, rgba(26,15,10,0.45) 72%, rgba(26,15,10,0.9) 100%)",
            }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-[#2a1810]/30 via-transparent to-[#1a0f0a]/70" />

          {/* corner scrim over the source watermark */}
          <div
            className="absolute top-0 right-0 w-40 h-24 sm:w-56 sm:h-32"
            style={{
              background:
                "radial-gradient(ellipse at top right, rgba(20,12,8,0.85) 0%, rgba(20,12,8,0.5) 45%, transparent 75%)",
            }}
          />

          {/* ambient golden glow */}
          <div className="absolute inset-0 opacity-40">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/20 blur-3xl" />
          </div>

          {/* frosted glass card keeps the loading UI legible over any moment of the clip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-center px-10 py-10 sm:px-16 sm:py-12 rounded-4xl backdrop-blur-md bg-[#1a0f0a]/40 border border-gold-light/20 shadow-[0_8px_60px_rgba(0,0,0,0.4)]"
          >
            {/* rotating ornament ring */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative flex items-center justify-center"
            >
              <svg
                className="animate-spin-slow w-40 h-40 sm:w-52 sm:h-52"
                viewBox="0 0 200 200"
                fill="none"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="92"
                  stroke="url(#ring-gold)"
                  strokeWidth="1"
                  strokeDasharray="4 10"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="78"
                  stroke="url(#ring-gold)"
                  strokeWidth="0.5"
                />
                <defs>
                  <linearGradient id="ring-gold" x1="0" y1="0" x2="200" y2="200">
                    <stop offset="0" stopColor="#8f6e26" />
                    <stop offset="0.5" stopColor="#ecd394" />
                    <stop offset="1" stopColor="#8f6e26" />
                  </linearGradient>
                </defs>
              </svg>

              <motion.div
                className="absolute font-script text-6xl sm:text-7xl text-gold-light animate-heartbeat"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 1 }}
              >
                {monogram}
              </motion.div>
            </motion.div>

            {/* text */}
            <motion.p
              key={progress < 100 ? "line1" : "line2"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-10 font-display italic text-xl sm:text-2xl text-ivory tracking-wide text-center px-6"
            >
              {progress < 100 ? "Our Love Story Begins..." : "Welcome To Our Wedding"}
            </motion.p>

            {/* progress bar */}
            <div className="mt-8 w-56 sm:w-72 h-[2px] bg-ivory/15 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-linear-to-r from-gold-deep via-gold-light to-gold-deep"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-3 text-xs tracking-[0.3em] text-gold-light/70 font-body uppercase">
              {Math.min(100, Math.round(progress))}%
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
