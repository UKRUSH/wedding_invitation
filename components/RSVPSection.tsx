"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, PartyPopper, Users } from "lucide-react";
import SectionHeading from "./SectionHeading";

type Attendance = "yes" | "no";

export default function RSVPSection() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<Attendance>("yes");
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
  }

  return (
    <section id="rsvp" className="relative py-24 px-6 bg-blush overflow-hidden">
      <div className="mx-auto max-w-xl">
        <SectionHeading
          eyebrow="Kindly Reply"
          title="RSVP"
          subtitle="Please let us know if you'll be joining us — your presence is the best gift."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="corner-frame glass-panel rounded-2xl p-6 sm:p-10"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="thanks"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center text-center gap-4 py-6"
              >
                <PartyPopper className="w-12 h-12 text-gold" strokeWidth={1.3} />
                <h3 className="font-display text-2xl text-ink">
                  Thank you, {name}!
                </h3>
                <p className="font-body text-ink-soft max-w-sm">
                  {attendance === "yes"
                    ? "We're so delighted you'll be celebrating with us. See you at the altar!"
                    : "We'll miss you, but thank you for letting us know. You'll be in our hearts."}
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
              >
                <div className="flex flex-col gap-2">
                  <label className="font-body text-sm tracking-wide text-ink-soft uppercase">
                    Your Name
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="input-elegant"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <span className="font-body text-sm tracking-wide text-ink-soft uppercase">
                    Will you attend?
                  </span>
                  <div className="flex gap-3">
                    {(["yes", "no"] as Attendance[]).map((val) => (
                      <button
                        type="button"
                        key={val}
                        onClick={() => setAttendance(val)}
                        className={`flex-1 rounded-xl border px-4 py-3 font-body transition-all duration-300 ${
                          attendance === val
                            ? "border-gold bg-gold/20 text-ink shadow-[0_4px_14px_rgba(201,161,74,0.3)] scale-[1.02]"
                            : "border-gold/30 text-ink-soft hover:bg-gold/10 hover:border-gold/50"
                        }`}
                      >
                        {val === "yes" ? "Joyfully Accept" : "Regretfully Decline"}
                      </button>
                    ))}
                  </div>
                </div>

                {attendance === "yes" && (
                  <div className="flex flex-col gap-2">
                    <label className="font-body text-sm tracking-wide text-ink-soft uppercase flex items-center gap-2">
                      <Users className="w-4 h-4" /> Number of Guests
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="input-elegant"
                    />
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <label className="font-body text-sm tracking-wide text-ink-soft uppercase">
                    Message (optional)
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    placeholder="Leave a note for the couple..."
                    className="input-elegant resize-none"
                  />
                </div>

                <button type="submit" className="btn-elegant btn-gold mt-2">
                  <Send className="w-4 h-4" />
                  Send RSVP
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
