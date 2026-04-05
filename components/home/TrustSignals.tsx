"use client";

import { ShieldCheck, Clock, Truck, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  { icon: ShieldCheck, title: "100% Original", desc: "Authentic extrait formulations" },
  { icon: Clock, title: "Long Lasting", desc: "8–14h+ on skin" },
  { icon: Truck, title: "Fast Delivery", desc: "Nationwide shipping" },
  { icon: RotateCcw, title: "Easy Returns", desc: "Hassle-free support" },
];

export function TrustSignals() {
  return (
    <section className="py-16 border-y border-line bg-white/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-4 rounded-2xl border border-line/80 bg-cream/50 p-6 shadow-sm"
            >
              <it.icon className="h-8 w-8 shrink-0 mx-auto sm:mx-0" strokeWidth={1.25} />
              <div className="min-w-0">
                <h3 className="font-display text-lg">{it.title}</h3>
                <p className="text-sm text-muted mt-1">{it.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
