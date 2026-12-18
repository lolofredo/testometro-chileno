"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Solo texto, sin íconos. Los memes quedan en el pie de página.
const items = [
  { href: "/tests", label: "Tests" },
  { href: "/rankings", label: "Rankings" }
];

export function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden shrink-0 items-center gap-2 sm:flex">
      {items.map(({ href, label }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            aria-current={active ? "page" : undefined}
            className={`focus-ring inline-flex min-h-11 items-center rounded-lg px-2.5 text-[13px] font-extrabold uppercase tracking-[0.04em] sm:px-3.5 sm:text-sm ${
              active ? "text-paper underline decoration-mustard decoration-[3px] underline-offset-[6px]" : "text-paper/70 hover:text-paper"
            }`}
            href={href}
            key={href}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
