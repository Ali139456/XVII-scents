"use client";

import Link from "next/link";

export function SectionHeading({
  title,
  subtitle,
  href,
  cta,
}: {
  title: string;
  subtitle?: string;
  href?: string;
  cta?: string;
}) {
  return (
    <div className="mb-10 md:mb-12 flex flex-col items-center gap-4 text-center md:flex-row md:items-end md:justify-between md:text-left">
      <div className="max-w-2xl mx-auto sm:mx-0">
        <h2 className="font-display text-3xl md:text-4xl">{title}</h2>
        {subtitle && (
          <p className="text-muted mt-2 max-w-2xl mx-auto sm:mx-0">{subtitle}</p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className="text-sm font-semibold underline underline-offset-4 hover:text-muted shrink-0"
        >
          {cta ?? "View all"}
        </Link>
      )}
    </div>
  );
}
