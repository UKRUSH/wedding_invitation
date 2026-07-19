"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music, Music4 } from "lucide-react";

export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userControlledRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Browsers block unmuted autoplay until the user interacts with the
    // page, so try immediately and fall back to starting on the first
    // tap/click anywhere. Deliberately excludes "keydown" — that would also
    // fire while a guest is simply typing into the RSVP or guest-wishes
    // forms, silently resuming music after they'd paused it.
    const events: Array<keyof DocumentEventMap> = ["click", "touchend"];

    const unlock = () => {
      events.forEach((event) => document.removeEventListener(event, unlock));
      // If the guest already made an explicit play/pause choice via the
      // button by the time this fires, respect that instead of overriding it.
      if (userControlledRef.current) return;
      audio.play().catch(() => {});
    };

    audio.play().catch(() => {});
    events.forEach((event) => document.addEventListener(event, unlock));

    return () => {
      events.forEach((event) => document.removeEventListener(event, unlock));
    };
  }, []);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    userControlledRef.current = true;

    if (audio.paused) {
      audio.play().catch(() => {
        // autoplay/blocked or file missing — ignore gracefully
      });
    } else {
      audio.pause();
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/wedding-song.mp3"
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <motion.button
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full glass-panel flex items-center justify-center text-gold-deep shadow-lg hover:scale-110 active:scale-95 transition-transform"
      >
        <motion.span
          animate={playing ? { rotate: 360 } : { rotate: 0 }}
          transition={
            playing
              ? { repeat: Infinity, duration: 6, ease: "linear" }
              : { duration: 0.3 }
          }
        >
          {playing ? <Music4 className="w-6 h-6" /> : <Music className="w-6 h-6" />}
        </motion.span>
      </motion.button>
    </>
  );
}
