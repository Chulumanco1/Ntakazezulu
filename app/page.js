import Link from "next/link";
import ServiceCard from "../components/ServiceCard";
import { mapsUrl, primaryPhone, services, site, whatsappUrl } from "../lib/site";

export default function Home() {
  return (
    <div>
      <section className="hero-grid border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-brick">
            Mthatha · Eastern Cape
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-tight text-ink md:text-6xl">
            Solid work for homes and businesses — paving, building, plumbing and more.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            {site.name} is a local contractor based in Southernwood. One number for a quote,
            whether you need a driveway, a ceiling, cameras, or a leak fixed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-brick px-6 py-3 text-white hover:bg-brick-dark"
            >
              Request a quote
            </Link>
            <a
              href={whatsappUrl()}
              className="rounded-full border border-line bg-card px-6 py-3 hover:border-brick/40"
            >
              WhatsApp us
            </a>
            <a href={`tel:${primaryPhone.tel}`} className="rounded-full px-6 py-3 text-muted hover:text-ink">
              Call {primaryPhone.label}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl">What we do</h2>
            <p className="mt-2 text-muted">Nine services. Same crew. Same number.</p>
          </div>
          <Link href="/services" className="hidden text-sm font-medium text-brick hover:underline md:inline">
            See all services
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service) => (
            <ServiceCard key={service.slug} service={service} href="/services" />
          ))}
        </div>
        <Link
          href="/services"
          className="mt-8 inline-block text-sm font-medium text-brick hover:underline md:hidden"
        >
          See all services
        </Link>
      </section>

      <section className="border-y border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-3 md:px-6">
          <div>
            <p className="text-sm uppercase tracking-widest text-brick">Local</p>
            <p className="mt-2 text-xl">Based in Southernwood, serving Mthatha.</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-widest text-brick">Direct</p>
            <p className="mt-2 text-xl">Call or WhatsApp. No call centre, no runaround.</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-widest text-brick">Practical</p>
            <p className="mt-2 text-xl">Quotes for the job you actually have, not a package deal.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="rounded-3xl bg-[#1c1712] px-6 py-12 text-[#f3eee4] md:px-12">
          <h2 className="text-3xl md:text-4xl">Need someone on site?</h2>
          <p className="mt-3 max-w-xl text-[#d7cdc0]">
            Tell us the address, what is wrong or what you want built, and we will come back
            with next steps. Walk-ins: {site.address.line1}, {site.address.suburb}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full bg-brick px-6 py-3 text-white hover:bg-brick-dark">
              Send the details
            </Link>
            <a href={mapsUrl()} className="rounded-full border border-white/20 px-6 py-3 hover:bg-white/5">
              Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
