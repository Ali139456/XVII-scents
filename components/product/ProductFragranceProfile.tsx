"use client";

import { motion } from "framer-motion";
import type { FragranceProfile } from "@/types";
import clsx from "clsx";

const BAR_SEGMENTS = 28;

function DottedBar({
  value,
  maxValue,
}: {
  value: number;
  maxValue: number;
}) {
  const filled = Math.max(
    1,
    Math.round((value / maxValue) * BAR_SEGMENTS),
  );
  return (
    <div
      className="flex min-w-0 flex-1 items-center justify-center gap-0.5 sm:justify-end"
      aria-hidden
    >
      {Array.from({ length: BAR_SEGMENTS }, (_, i) => (
        <span
          key={i}
          className={clsx(
            "h-3 w-[5px] rounded-[1px] shrink-0 transition-colors duration-300",
            i < filled ? "bg-plum" : "bg-line/90",
          )}
        />
      ))}
    </div>
  );
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const row = {
  hidden: { opacity: 0, x: -12 },
  show: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 380, damping: 28 },
  },
};

export function ProductFragranceProfile({
  profile,
}: {
  profile: FragranceProfile;
}) {
  const maxPct = Math.max(
    ...profile.ingredients.map((i) => i.percent),
    0.1,
  );

  return (
    <section className="mt-20 w-full pt-4 sm:mt-24 sm:pt-6 lg:mt-32 lg:pt-8">
      <div className="relative overflow-hidden rounded-[2rem] border border-gold/35 bg-white shadow-[0_24px_80px_rgba(0,0,0,0.06)]">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

        <div className="px-5 pb-12 pt-14 sm:px-7 sm:pb-14 sm:pt-16 md:px-10 md:pb-16 md:pt-[4.5rem]">
          <div className="mb-12 flex flex-col items-center gap-5 text-center md:mb-14 md:flex-row md:items-end md:justify-between md:gap-6 md:text-left">
            <div className="max-w-md md:max-w-none">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.35em] text-gold md:mb-2">
                Composition
              </p>
              <h2 className="font-display text-3xl tracking-tight text-ink md:text-4xl">
                Fragrance architecture
              </h2>
              <p className="mt-2 max-w-md text-sm text-muted mx-auto md:mx-0">
                Layered extrait structure — how each accord opens, evolves, and
                settles on skin.
              </p>
            </div>
            <div className="hidden h-12 w-px bg-gold/25 md:block" />
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:justify-end">
              <span className="rounded-full border border-gold/40 bg-cream/80 px-4 py-2 text-xs font-medium text-ink">
                XVII formulation
              </span>
              <span className="rounded-full border border-line bg-white px-4 py-2 text-xs text-muted">
                Lab-style breakdown
              </span>
            </div>
          </div>

          {/* Notes grid */}
          <div className="mb-12">
            <p className="mb-4 text-center text-[11px] font-semibold uppercase tracking-[0.3em] text-gold md:text-left">
              Fragrance notes
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 rounded-2xl border border-gold/30 overflow-hidden shadow-sm">
              {(
                [
                  { label: "Top notes", items: profile.topNotes },
                  { label: "Middle notes", items: profile.middleNotes },
                  { label: "Base notes", items: profile.baseNotes },
                ] as const
              ).map((col, idx) => (
                <div
                  key={col.label}
                  className={clsx(
                    "flex flex-col",
                    idx > 0 && "md:border-l border-gold/25",
                  )}
                >
                  <div className="bg-ink px-4 py-3.5 text-center">
                    <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gold">
                      {col.label}
                    </span>
                  </div>
                  <div className="bg-white px-5 py-8 flex flex-wrap gap-2 justify-center content-start min-h-[120px]">
                    {col.items.map((note) => (
                      <span
                        key={note}
                        className="inline-flex items-center rounded-full border border-line bg-cream/50 px-3 py-1.5 text-xs font-medium text-ink/90"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px rounded-2xl overflow-hidden border border-line bg-line mb-12">
            {(
              [
                {
                  k: "Concentration",
                  v: profile.concentration,
                },
                { k: "Sillage", v: profile.sillage },
                { k: "Longevity", v: profile.longevity },
              ] as const
            ).map((cell) => (
              <div
                key={cell.k}
                className="bg-cream/40 backdrop-blur-sm px-6 py-6 text-center"
              >
                <p className="text-[10px] tracking-[0.25em] uppercase text-muted mb-2">
                  {cell.k}
                </p>
                <p className="font-display text-lg md:text-xl text-ink font-medium leading-snug">
                  {cell.v}
                </p>
              </div>
            ))}
          </div>

          {/* Ingredient composition */}
          <div>
            <p className="mb-6 text-center text-[11px] font-semibold uppercase tracking-[0.3em] text-gold md:text-left">
              Ingredient composition
            </p>
            <motion.ul
              className="space-y-5"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
            >
              {profile.ingredients.map((ing) => (
                <motion.li
                  key={ing.name}
                  variants={row}
                  className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-center sm:gap-6 sm:text-left"
                >
                  <span className="w-full max-w-[280px] shrink-0 text-sm leading-snug text-ink/90 sm:w-[min(42%,280px)]">
                    {ing.name}
                  </span>
                  <div className="flex w-full max-w-md items-center gap-3 min-w-0 sm:max-w-none sm:flex-1 sm:gap-4">
                    <DottedBar value={ing.percent} maxValue={maxPct} />
                    <span className="w-12 shrink-0 text-right text-sm font-semibold tabular-nums text-ink sm:w-14">
                      {ing.percent}%
                    </span>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
}
