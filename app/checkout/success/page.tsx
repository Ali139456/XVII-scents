import Link from "next/link";

export default function CheckoutSuccess({
  searchParams,
}: {
  searchParams: { order?: string };
}) {
  const id = searchParams.order;
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl mb-4">Thank you</h1>
      <p className="text-muted mb-2">
        Your order {id && id !== "ok" ? `#${id}` : ""} has been received.
      </p>
      <p className="text-sm text-muted mb-10">
        Check your email for confirmation. We&apos;ll contact you on WhatsApp
        for payment and delivery.
      </p>
      <Link
        href="/shop"
        className="inline-flex rounded-full bg-ink text-cream px-8 py-3 text-sm font-semibold"
      >
        Continue shopping
      </Link>
    </div>
  );
}
