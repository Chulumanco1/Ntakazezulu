"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { primaryPhone, site } from "../lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brick text-sm font-semibold tracking-wide text-white">
            NZ
          </span>
          <span className="leading-tight">
            <span className="block font-semibold text-ink">{site.shortName}</span>
            <span className="block text-xs text-muted">Trading · Mthatha</span>
        </span>
      </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
          <Link
                key={link.href}
                href={link.href}
                className={`text-sm ${active ? "font-semibold text-brick" : "text-ink/80 hover:text-brick"}`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={`tel:${primaryPhone.tel}`}
            className="rounded-full bg-brick px-4 py-2 text-sm font-medium text-white hover:bg-brick-dark"
          >
            Call {primaryPhone.label}
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-ink md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-card px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
                  <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 text-base hover:bg-bg"
              >
                {link.label}
                  </Link>
            ))}
            <a
              href={`tel:${primaryPhone.tel}`}
              className="mt-2 rounded-full bg-brick px-4 py-3 text-center text-white"
            >
              Call {primaryPhone.label}
            </a>
            </div>
        </nav>
        )}
    </header>
  );
}
