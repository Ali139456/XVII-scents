export function buildWhatsAppUrl(
  phoneDigits: string,
  message: string,
): string {
  const n = phoneDigits.replace(/\D/g, "");
  const text = encodeURIComponent(message);
  return `https://wa.me/${n}?text=${text}`;
}

export function orderLineItem(
  name: string,
  qty: number,
  lineTotal: number,
): string {
  return `• ${name} × ${qty} — Rs.${lineTotal}`;
}
