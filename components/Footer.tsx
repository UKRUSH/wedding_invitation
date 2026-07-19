"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { wedding } from "@/lib/wedding-data";

export default function Footer() {
  return (
    <footer className="relative py-16 px-6 bg-linear-to-b from-blush to-ivory-deep text-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative flex flex-col items-center gap-3"
      >
        <div className="absolute inset-0 -z-10 rounded-full bg-rose/20 blur-3xl scale-150" />
        <span className="font-script text-4xl sm:text-5xl text-rose-deep drop-shadow-[0_2px_10px_rgba(177,106,116,0.25)]">
          {wedding.groom} &amp; {wedding.bride}
        </span>
        <div className="flex items-center gap-2 text-gold-deep">
          <span className="gold-divider w-10" />
          <Heart className="w-4 h-4 fill-rose text-rose animate-heartbeat" />
          <span className="gold-divider w-10" />
        </div>
        <p className="font-body text-ink-soft max-w-md">
          With hearts full of joy, we thank you for being part of our story.
        </p>
        <p className="font-body text-xs tracking-[0.3em] uppercase text-ink-soft/60 mt-4">
          {wedding.dateLabel} &middot; {wedding.venueAddress}
        </p>
      </motion.div>
    </footer>
  );
}
