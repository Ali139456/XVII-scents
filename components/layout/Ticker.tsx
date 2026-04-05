"use client";

export function Ticker() {
  const items = [
    "🔥 Flat 10% OFF — Use Code: XVII10",
    "100% original extrait de parfum",
    "Fast delivery nationwide",
    "Secure checkout & EasyPaisa",
  ];
  const doubled = [...items, ...items];
  return (
    <div className="bg-ink text-cream text-xs sm:text-sm py-2 overflow-hidden border-b border-white/10">
      <div className="flex whitespace-nowrap animate-marquee gap-16 px-4">
        {doubled.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-2 font-medium">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
