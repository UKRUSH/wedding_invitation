"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Heart } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { galleryImages } from "@/lib/wedding-data";

export default function PhotoGallery() {
  return (
    <section className="relative py-24 px-6 bg-ivory">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Our Moments"
          title="Photo Gallery"
          subtitle="A few frames from our journey together."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
          {galleryImages.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: (i % 3) * 0.12, duration: 0.6, ease: "easeOut" }}
              whileHover={{ y: -8, scale: 1.03, rotate: i % 2 === 0 ? -1 : 1 }}
              className="tilt-card relative aspect-square rounded-2xl overflow-hidden border border-gold/40 shadow-lg group"
            >
              <Image
                src={encodeURI(src)}
                alt={`Wedding memory ${i + 1}`}
                fill
                sizes="(min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <span className="tilt-sheen" />
              <div className="absolute inset-0 border-2 border-ivory/30 rounded-2xl pointer-events-none" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 flex items-center justify-center gap-2 text-rose-deep"
        >
          <Heart className="w-4 h-4 fill-rose" />
          <span className="font-body italic text-ink-soft">
            More memories to be made on our big day
          </span>
          <Heart className="w-4 h-4 fill-rose" />
        </motion.div>
      </div>
    </section>
  );
}
