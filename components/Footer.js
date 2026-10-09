import Link from "next/link";
import { mapsUrl, site } from "../lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-[#1c1712] text-[#f3eee4]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:px-6">
          <div>
          <p className="font-[family-name:var(--font-display)] text-xl">{site.name}</p>
          <p className="mt-2 max-w-xs text-sm text-[#d7cdc0]">{site.tagline}</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Visit / write</p>
          <p className="mt-2 text-[#d7cdc0]">
            {site.address.line1}
            <br />
            {site.address.suburb}, {site.address.city}
            <br />
            {site.address.postalCode}
          </p>
          <a className="mt-2 inline-block text-[#e8c36a] hover:underline" href={mapsUrl()}>
            Open in Google Maps
          </a>
          </div>
        <div className="text-sm">
          <p className="font-semibold">Contact</p>
          <div className="mt-2 space-y-1 text-[#d7cdc0]">
            {site.phones.map((p) => (
              <p key={p.tel}>
                <a className="hover:text-white" href={`tel:${p.tel}`}>
                  {p.label}
                </a>
              </p>
            ))}
            <p>
              <a className="hover:text-white" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          </div>
          <nav className="mt-4 flex gap-4 text-[#e8c36a]">
            <Link href="/services" className="hover:underline">
              Services
            </Link>
            <Link href="/contact" className="hover:underline">
              Get a quote
            </Link>
          </nav>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-[#b7ada1]">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
