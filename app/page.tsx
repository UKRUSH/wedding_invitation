"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import Hero from "@/components/Hero";
import EventDetails from "@/components/EventDetails";
import PhotoGallery from "@/components/PhotoGallery";
import MapSection from "@/components/MapSection";
import RSVPSection from "@/components/RSVPSection";
import GuestWishes from "@/components/GuestWishes";
import MusicToggle from "@/components/MusicToggle";
import Footer from "@/components/Footer";
import SectionDivider from "@/components/SectionDivider";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "auto";
  }, [loading]);

  return (
    <>
      {loading && <LoadingScreen onFinish={() => setLoading(false)} />}

      {!loading && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <Hero />
          <EventDetails />
          <SectionDivider fromClassName="bg-ivory-deep" toColor="var(--color-ivory)" />
          <PhotoGallery />
          <SectionDivider fromClassName="bg-ivory" toColor="var(--color-ivory-deep)" flip />
          <MapSection />
          <SectionDivider fromClassName="bg-ivory-deep" toColor="var(--color-blush)" />
          <RSVPSection />
          <SectionDivider fromClassName="bg-blush" toColor="var(--color-ivory)" flip />
          <GuestWishes />
          <SectionDivider fromClassName="bg-ivory" toColor="var(--color-blush)" />
          <Footer />
          <MusicToggle />
        </motion.main>
      )}
    </>
  );
}
