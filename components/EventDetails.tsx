"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";
import CountdownTimer from "./CountdownTimer";
import { wedding } from "@/lib/wedding-data";

const cards = [
  {
    icon: Calendar,
    title: "The Date",
    line1: wedding.dateLabel,
    line2: "Save the day",
  },
  {
    icon: Clock,
    title: "The Time",
    line1: wedding.timeLabel,
    line2: "Ceremony begins",
  },
  {
    icon: MapPin,
    title: "The Venue",
    line1: wedding.venueName,
    line2: wedding.venueAddress,
  },
];

export default function EventDetails() {
  return (
    <section className="relative py-24 px-6 bg-ivory-deep">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Save the Date"
          title="Wedding Celebration"
          subtitle="We can't wait to celebrate this beautiful new chapter with the people we love most."
        />

        <div className="grid gap-6 sm:grid-cols-3">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="corner-frame glass-panel rounded-2xl p-8 flex flex-col items-center text-center gap-3 transition-shadow duration-500 hover:shadow-[0_18px_40px_rgba(139,100,60,0.22)]"
            >
              <div className="w-14 h-14 rounded-full flex items-center justify-center bg-linear-to-br from-gold-light to-gold text-ivory shadow-[0_4px_16px_rgba(201,161,74,0.45)]">
                <card.icon className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-xl text-ink tracking-wide mt-2">
                {card.title}
              </h3>
              <p className="font-body text-lg text-rose-deep">{card.line1}</p>
              <p className="font-body text-sm text-ink-soft">{card.line2}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center font-script text-2xl text-rose-deep mb-6"
          >
            Counting down to forever
          </motion.p>
          <CountdownTimer />
        </div>
      </div>
    </section>
  );
}
