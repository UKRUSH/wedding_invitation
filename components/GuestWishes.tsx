"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MessageCircleHeart } from "lucide-react";
import SectionHeading from "./SectionHeading";

type Wish = {
  id: string;
  name: string;
  message: string;
};

const STORAGE_KEY = "wedding-guest-wishes";

const seedWishes: Wish[] = [
  {
    id: "seed-1",
    name: "Sarah & James",
    message: "Wishing you a lifetime of love and laughter. Congratulations!",
  },
  {
    id: "seed-2",
    name: "The Fernando Family",
    message: "So happy for you both. Can't wait to celebrate on your special day!",
  },
];

export default function GuestWishes() {
  const [wishes, setWishes] = useState<Wish[]>(seedWishes);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed: Wish[] = JSON.parse(stored);
        // localStorage only exists client-side, so this can't be read during
        // the initial render — syncing it in here is unavoidable.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setWishes([...seedWishes, ...parsed]);
      } catch {
        // ignore malformed storage
      }
    }
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newWish: Wish = { id: crypto.randomUUID(), name, message };
    const updated = [...wishes, newWish];
    setWishes(updated);

    const customOnly = updated.filter(
      (w) => !seedWishes.some((s) => s.id === w.id)
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customOnly));

    setName("");
    setMessage("");
  }

  return (
    <section className="relative py-24 px-6 bg-ivory">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          eyebrow="With Love"
          title="Guest Wishes"
          subtitle="Leave us a message — we'll treasure every word."
        />

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="corner-frame glass-panel rounded-2xl p-6 sm:p-8 flex flex-col gap-4 mb-10"
        >
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="input-elegant"
          />
          <textarea
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            placeholder="Write your wishes for the couple..."
            className="input-elegant resize-none"
          />
          <button type="submit" className="btn-elegant btn-rose self-center">
            <MessageCircleHeart className="w-4 h-4" />
            Leave a Wish
          </button>
        </motion.form>

        <div className="flex flex-col gap-4">
          <AnimatePresence initial={false}>
            {wishes.map((wish) => (
              <motion.div
                key={wish.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl border border-gold/30 bg-ivory-deep/60 p-5 flex gap-3 transition-shadow duration-300 hover:shadow-[0_10px_28px_rgba(139,100,60,0.16)] hover:border-gold/50"
              >
                <Heart className="w-5 h-5 shrink-0 text-rose-deep fill-rose mt-1" />
                <div>
                  <p className="font-display text-lg text-ink">{wish.name}</p>
                  <p className="font-body text-ink-soft wish-quote">
                    {wish.message}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
