"use client";

import { motion } from "framer-motion";

const quotes = [
  {
    name: "Ayesha K.",
    text: "The longevity is insane — one spray of Sauvage Elixir lasted through dinner and after.",
  },
  {
    name: "Bilal M.",
    text: "Minimal packaging, maximum impact. Feels like a niche house at a fair price.",
  },
  {
    name: "Sara R.",
    text: "Rose Éclat is my daily signature. Compliments every single time.",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-white border-y border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl md:text-4xl text-center mb-14">
          Loved by fragrance lovers
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {quotes.map((q, i) => (
            <motion.blockquote
              key={q.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-line bg-cream/60 p-8 shadow-sm text-center md:text-left"
            >
              <p className="text-lg leading-relaxed">&ldquo;{q.text}&rdquo;</p>
              <footer className="mt-6 text-sm font-medium text-muted md:text-left">
                — {q.name}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
