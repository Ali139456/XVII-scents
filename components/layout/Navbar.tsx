"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cart-store";
import clsx from "clsx";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/collections/men", label: "Men" },
  { href: "/collections/women", label: "Women" },
  { href: "/collections/unisex", label: "Unisex" },
  { href: "/collections/best-sellers", label: "Best Sellers" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const count = useCartStore((s) =>
    s.lines.reduce((a, l) => a + l.quantity, 0),
  );

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = q.trim();
    if (query) window.location.href = `/shop?q=${encodeURIComponent(query)}`;
    else window.location.href = "/shop";
  };

  const navClass = useMemo(
    () =>
      clsx(
        "sticky top-0 z-50 transition-all duration-300 border-b border-line/60",
        "bg-cream/75 backdrop-blur-xl supports-[backdrop-filter]:bg-cream/65",
      ),
    [],
  );

  return (
    <header className={navClass}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 md:h-20 items-center justify-between gap-3">
          {/* Mobile: balanced wings so logo stays visually centered */}
          <div className="flex w-11 shrink-0 items-center justify-start lg:hidden">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/90"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          <div className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center lg:static lg:left-auto lg:top-auto lg:z-auto lg:translate-x-0 lg:translate-y-0 lg:flex-1 lg:justify-start lg:gap-10">
            <Link href="/" className="shrink-0 lg:mr-0">
              <Image
                src="/logo.png"
                alt="XVII Scents"
                width={140}
                height={48}
                className="h-9 sm:h-10 md:h-12 w-auto max-w-[128px] sm:max-w-none object-contain"
                priority
              />
            </Link>
            <nav className="ml-6 hidden lg:flex items-center gap-8 text-sm font-medium text-ink/80">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={clsx(
                    "hover:text-ink transition-colors whitespace-nowrap",
                    pathname === l.href && "text-ink",
                  )}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex w-11 shrink-0 items-center justify-end gap-2 sm:w-auto sm:shrink sm:gap-3 lg:min-w-0">
            <form
              onSubmit={onSearch}
              className="hidden sm:flex items-center rounded-full border border-line bg-white/80 px-3 py-1.5 shadow-sm"
            >
              <Search className="h-4 w-4 text-muted" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search fragrances..."
                className="ml-2 bg-transparent text-sm outline-none w-32 md:w-44 placeholder:text-muted"
              />
            </form>

            <Link
              href="/cart"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/90 shadow-sm hover:shadow transition-shadow"
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[1.125rem] h-[1.125rem] rounded-full bg-ink text-cream text-[10px] flex items-center justify-center px-1">
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/40 lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="absolute right-0 top-0 h-full w-[min(100%,320px)] bg-cream shadow-lift p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-8">
                <span className="font-display text-lg">Menu</span>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setOpen(false)}
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <form onSubmit={onSearch} className="mb-6 flex gap-2">
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search..."
                  className="flex-1 rounded-full border border-line px-4 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="rounded-full bg-ink text-cream px-4 py-2 text-sm"
                >
                  Go
                </button>
              </form>
              <ul className="space-y-4">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="text-lg font-medium"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/" onClick={() => setOpen(false)}>
                    Home
                  </Link>
                </li>
              </ul>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
