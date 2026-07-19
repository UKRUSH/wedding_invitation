"use client";

import { motion } from "framer-motion";
import { Heart, ChevronDown } from "lucide-react";
import FloralCorner from "./FloralCorner";
import FloatingParticles from "./FloatingParticles";
import { wedding } from "@/lib/wedding-data";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-6 py-24">
      {/* background gradient + particles */}
      <div className="absolute inset-0 bg-linear-to-b from-blush/40 via-ivory to-ivory-deep" />
      <FloatingParticles count={20} />

      <FloralCorner className="absolute top-4 left-4 w-24 h-24 sm:w-36 sm:h-36" />
      <FloralCorner className="absolute top-4 right-4 w-24 h-24 sm:w-36 sm:h-36 -scale-x-100" />
      <FloralCorner className="absolute bottom-4 left-4 w-24 h-24 sm:w-36 sm:h-36 -scale-y-100" />
      <FloralCorner className="absolute bottom-4 right-4 w-24 h-24 sm:w-36 sm:h-36 -scale-x-100 -scale-y-100" />

      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <span className="font-script text-2xl sm:text-5xl text-rose-deep">
          Wedding Invitation
        </span>

        <div className="mt-8 max-w-2xl">
          <p className="font-body text-base sm:text-lg text-ink-soft leading-relaxed tracking-wide">
            Together with their families
          </p>
        </div>

        <div className="relative mt-6 flex flex-col sm:flex-row items-center gap-2 sm:gap-6 md:gap-8 max-w-full px-2">
          <div className="absolute inset-0 -z-10 rounded-full bg-gold-light/25 blur-3xl scale-125" />

          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9, ease: "easeOut" }}
            className="font-display shimmer-gold drop-shadow-[0_2px_10px_rgba(139,100,60,0.25)] leading-tight"
            style={{ fontSize: "clamp(2.25rem, 11vw, 7rem)" }}
          >
            {wedding.groom}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.6, type: "spring" }}
          >
            <Heart
              className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-rose-deep fill-rose animate-heartbeat drop-shadow-[0_2px_8px_rgba(177,106,116,0.45)]"
              strokeWidth={1.5}
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9, ease: "easeOut" }}
            className="font-display shimmer-gold drop-shadow-[0_2px_10px_rgba(139,100,60,0.25)] leading-tight"
            style={{ fontSize: "clamp(2.25rem, 11vw, 7rem)" }}
          >
            {wedding.bride}
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-8 max-w-xl font-body italic text-lg sm:text-xl text-ink-soft leading-relaxed"
        >
          request the pleasure of your presence
          <br />
          at their wedding celebration
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="corner-frame mt-10 glass-panel rounded-2xl px-8 py-6 sm:px-12 sm:py-7 flex flex-col items-center gap-2"
        >
          <p className="font-display text-xl sm:text-2xl text-ink tracking-wide">
            {wedding.dateLabel}
          </p>
          <span className="w-16 gold-divider" />
          <p className="font-body text-base sm:text-lg text-ink-soft">
            {wedding.timeLabel} &middot; {wedding.venueName}
          </p>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 flex flex-col items-center gap-1 text-gold-deep animate-gentle-bounce"
      >
        <span className="text-xs tracking-[0.3em] uppercase font-body">Scroll</span>
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
}
