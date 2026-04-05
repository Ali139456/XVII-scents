import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout",
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <h1 className="mb-10 text-center font-display text-4xl md:text-left md:text-5xl">
        Checkout
      </h1>
      <CheckoutForm />
    </div>
  );
}
