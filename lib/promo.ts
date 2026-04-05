const PROMOS: Record<string, { percent: number; label: string }> = {
  XVII10: { percent: 10, label: "XVII10 — 10% off" },
  WELCOME15: { percent: 15, label: "WELCOME15 — 15% off" },
};

export function applyPromo(code: string | undefined): {
  percent: number;
  label: string;
} | null {
  if (!code?.trim()) return null;
  const key = code.trim().toUpperCase();
  return PROMOS[key] ?? null;
}

export function discountAmount(subtotal: number, percent: number): number {
  return Math.round((subtotal * percent) / 100);
}
