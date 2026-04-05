"use client";

import { Gift, Lock, Headphones } from "lucide-react";

const items = [
  { icon: Gift, label: "Complimentary samples", sub: "On qualifying orders" },
  { icon: Lock, label: "Secure payments", sub: "EasyPaisa & verified checkout" },
  { icon: Headphones, label: "Concierge support", sub: "WhatsApp-first service" },
];

export function ServicesStrip() {
  return (
    <section className="py-12 border-y border-line bg-white/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3 text-center md:text-left">
          {items.map((it) => (
            <div
              key={it.label}
              className="flex flex-col items-center gap-3 md:flex-row md:items-start md:gap-4 md:justify-start"
            >
              <it.icon className="h-10 w-10 shrink-0 opacity-80 mx-auto md:mx-0" strokeWidth={1.1} />
              <div className="max-w-sm mx-auto md:mx-0 md:max-w-none">
                <p className="font-display text-lg">{it.label}</p>
                <p className="text-sm text-muted mt-1">{it.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
