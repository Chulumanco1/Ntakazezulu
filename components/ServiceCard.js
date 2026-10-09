import Link from "next/link";
import {
  BrickWall,
  Camera,
  Hammer,
  LampCeiling,
  LayoutGrid,
  Paintbrush,
  Square,
  Sun,
  Wrench,
} from "lucide-react";

const icons = {
  paving: BrickWall,
  building: Hammer,
  plumbing: Wrench,
  "camera-installation": Camera,
  aluminium: Square,
  painting: Paintbrush,
  solar: Sun,
  "built-in-systems": LayoutGrid,
  "design-ceilings": LampCeiling,
};

export function ServiceIcon({ slug }) {
  const Icon = icons[slug] || Hammer;
  return (
    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brick/10 text-brick">
      <Icon size={22} strokeWidth={1.75} />
    </span>
  );
}

export default function ServiceCard({ service, href, framed = true }) {
  const inner = (
    <>
      <ServiceIcon slug={service.slug} />
      <h3 className="mt-4 text-xl text-ink">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{service.short}</p>
    </>
  );

  const className = framed
    ? "block rounded-2xl border border-line bg-card p-6 shadow-[0_1px_0_rgba(28,23,18,0.04)] transition hover:-translate-y-0.5 hover:border-brick/30 hover:shadow-md"
    : "block";

  if (href) {
    return (
      <Link href={href} className={className}>
        {inner}
      </Link>
    );
  }

  return <article className={className}>{inner}</article>;
}
