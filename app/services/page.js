import { ServiceIcon } from "../../components/ServiceCard";
import { services } from "../../lib/site";

export const metadata = {
  title: "Services",
  description:
    "Paving, building, plumbing, camera installation, aluminium, painting, solar, built-in systems and design ceilings in Mthatha.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-brick">Services</p>
      <h1 className="mt-3 max-w-2xl text-4xl md:text-5xl">Work we take on around Mthatha</h1>
      <p className="mt-4 max-w-2xl text-muted">
        If you are not sure which heading your job falls under, just describe it. We would
        rather hear the problem than make you pick a category.
      </p>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.slug}
            id={service.slug}
            className="rounded-2xl border border-line bg-card p-6 md:p-8"
          >
            <ServiceIcon slug={service.slug} />
            <h2 className="mt-4 text-2xl">{service.title}</h2>
            <p className="mt-2 text-sm text-muted">{service.short}</p>
            <p className="mt-4 text-sm leading-relaxed text-ink/80">{service.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
