import { mapsUrl, site } from "../../lib/site";

export const metadata = {
  title: "About",
  description: `${site.name} is a local contractor in Southernwood, Mthatha offering building, paving and home services.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 md:px-6">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-brick">About</p>
      <h1 className="mt-3 text-4xl md:text-5xl">{site.name}</h1>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
        <p>
          This is a working contractor, not a national franchise. We operate from{" "}
          {site.address.line1} in {site.address.suburb}, {site.address.city}, and take on
          jobs for households and businesses in the area.
        </p>
        <p>
          The work ranges from paving and building through to plumbing, painting, aluminium,
          solar, security cameras, built-in units and design ceilings. If you need more than
          one of those on the same property, you deal with one team instead of five separate
          quotes that never line up.
        </p>
        <p>
          We keep contact simple: phone, WhatsApp or the form on this site. Tell us where the
          job is and what you need done. We will tell you if we can help and what it will take.
        </p>
      </div>

      <div className="mt-12 rounded-2xl border border-line bg-card p-6">
        <h2 className="text-2xl">Yard / office</h2>
        <p className="mt-3 text-muted">
          {site.address.line1}
          <br />
          {site.address.suburb}, {site.address.city}, {site.address.postalCode}
          <br />
          {site.address.province}
        </p>
        <a href={mapsUrl()} className="mt-4 inline-block text-brick hover:underline">
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
