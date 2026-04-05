import Link from "next/link";
import Image from "next/image";

const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
  ? `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER.replace(/\D/g, "")}`
  : "#";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-12 md:grid-cols-4 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start">
          <Image
            src="/logo.png"
            alt="XVII Scents"
            width={160}
            height={56}
            className="h-12 w-auto object-contain opacity-90 mx-auto md:mx-0"
          />
          <p className="mt-4 text-sm text-muted max-w-xs mx-auto md:mx-0">
            Premium extrait de parfum — curated for longevity, depth, and
            unmistakable presence.
          </p>
        </div>
        <div className="flex flex-col items-center md:items-start">
          <h3 className="font-display text-lg mb-4">Shop</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <Link href="/shop" className="hover:text-ink">
                All fragrances
              </Link>
            </li>
            <li>
              <Link href="/collections/men" className="hover:text-ink">
                Men
              </Link>
            </li>
            <li>
              <Link href="/collections/women" className="hover:text-ink">
                Women
              </Link>
            </li>
            <li>
              <Link href="/collections/premium" className="hover:text-ink">
                Premium
              </Link>
            </li>
          </ul>
        </div>
        <div className="flex flex-col items-center md:items-start">
          <h3 className="font-display text-lg mb-4">Policies</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <Link href="/policies/shipping" className="hover:text-ink">
                Shipping
              </Link>
            </li>
            <li>
              <Link href="/policies/returns" className="hover:text-ink">
                Returns
              </Link>
            </li>
            <li>
              <Link href="/policies/privacy" className="hover:text-ink">
                Privacy
              </Link>
            </li>
          </ul>
        </div>
        <div className="flex flex-col items-center md:items-start">
          <h3 className="font-display text-lg mb-4">Contact</h3>
          <p className="text-sm text-muted mb-4 max-w-xs">
            Questions? WhatsApp us for concierge support.
          </p>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full border border-ink px-5 py-2 text-sm font-medium hover:bg-ink hover:text-cream transition-colors mx-auto md:mx-0"
          >
            WhatsApp
          </a>
        </div>
      </div>
      <div className="border-t border-line py-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} XVII Scents. All rights reserved.
      </div>
    </footer>
  );
}
