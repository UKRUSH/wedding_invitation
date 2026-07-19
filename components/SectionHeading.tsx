"use client";

import { motion } from "framer-motion";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="flex flex-col items-center text-center gap-3 mb-12"
    >
      <span
        className={`font-script text-3xl sm:text-4xl drop-shadow-[0_1px_6px_rgba(177,106,116,0.2)] ${
          light ? "text-gold-light" : "text-rose-deep"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`font-display text-3xl sm:text-4xl md:text-5xl tracking-wide ${
          light ? "text-ivory" : "text-ink"
        }`}
      >
        {title}
      </h2>
      <div className="flex items-center gap-3 w-40 sm:w-56">
        <span className="gold-divider flex-1" />
        <span className="w-1.5 h-1.5 rotate-45 bg-gold shadow-[0_0_8px_rgba(201,161,74,0.6)]" />
        <span className="gold-divider flex-1" />
      </div>
      {subtitle ? (
        <p
          className={`font-body text-lg sm:text-xl max-w-xl ${
            light ? "text-ivory-deep/80" : "text-ink-soft"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
