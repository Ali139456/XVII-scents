"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[85vh] flex items-center">
      <div
        className="absolute inset-0 bg-gradient-to-br from-cream via-white to-[#ece8e4]"
        aria-hidden
      />
      {/* Soft radial highlights — no external image (avoids hotlink/404 in dev) */}
      <div
        className="absolute inset-0 opacity-90 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 20% 40%, rgba(0,0,0,0.04), transparent 50%), radial-gradient(ellipse 60% 40% at 80% 60%, rgba(0,0,0,0.03), transparent 45%)",
        }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/85 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24 md:py-32 w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center md:text-left"
        >
          <p className="text-sm tracking-[0.25em] uppercase text-muted mb-4">
            Extrait de Parfum · 40% concentration
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-balance">
            Elevate Your Scent Game – XVII Scents
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted max-w-xl mx-auto md:mx-0">
            Premium fragrances for every personality
          </p>
          <div className="mt-10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center md:justify-start gap-3 sm:gap-4 max-w-md mx-auto md:max-w-none md:mx-0">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-full bg-ink text-cream px-8 py-3.5 text-sm font-semibold shadow-lift hover:opacity-95 transition-opacity w-full sm:w-auto min-h-[48px]"
            >
              Shop Now
            </Link>
            <Link
              href="/collections/best-sellers"
              className="inline-flex items-center justify-center rounded-full border border-ink/20 bg-white/80 backdrop-blur px-8 py-3.5 text-sm font-semibold hover:border-ink/40 transition-colors w-full sm:w-auto min-h-[48px]"
            >
              View Collections
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
