"use client";

import { motion } from "framer-motion";
import { Navigation } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { wedding } from "@/lib/wedding-data";

export default function MapSection() {
  return (
    <section className="relative py-24 px-6 bg-ivory-deep">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Find Us"
          title="Wedding Venue"
          subtitle={`${wedding.venueName}, ${wedding.venueAddress}`}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="corner-frame glass-panel rounded-2xl overflow-hidden p-2"
        >
          <div className="rounded-xl overflow-hidden aspect-video">
            <iframe
              title="Wedding venue location"
              src={wedding.mapEmbedSrc}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>

        <div className="mt-6 flex justify-center">
          <a
            href={wedding.mapLinkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-elegant btn-gold"
          >
            <Navigation className="w-4 h-4" />
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
