import ContactForm from "../../components/ContactForm";
import { mapsUrl, primaryPhone, site, whatsappUrl } from "../../lib/site";

export const metadata = {
  title: "Contact",
  description: `Call, WhatsApp or email ${site.name} in Mthatha for a quote.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 md:grid-cols-2 md:px-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-brick">Contact</p>
        <h1 className="mt-3 text-4xl md:text-5xl">Get a quote</h1>
        <p className="mt-4 text-muted">
          The fastest way is WhatsApp or a phone call. The form is there if you would rather
          write it down.
        </p>

        <ul className="mt-8 space-y-4 text-ink">
          {site.phones.map((p) => (
            <li key={p.tel}>
              <span className="block text-sm text-muted">Phone</span>
              <a className="text-xl hover:text-brick" href={`tel:${p.tel}`}>
                {p.label}
              </a>
            </li>
          ))}
          <li>
            <span className="block text-sm text-muted">WhatsApp</span>
            <a className="text-xl hover:text-brick" href={whatsappUrl()}>
              Message {primaryPhone.label}
            </a>
          </li>
          <li>
            <span className="block text-sm text-muted">Email</span>
            <a className="text-xl hover:text-brick" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </li>
          <li>
            <span className="block text-sm text-muted">Address</span>
            <a className="text-xl hover:text-brick" href={mapsUrl()}>
              {site.address.line1}, {site.address.suburb}
            </a>
          </li>
        </ul>
      </div>

      <div className="rounded-3xl border border-line bg-card p-6 md:p-8">
        <h2 className="text-2xl">Send a message</h2>
        <p className="mt-2 mb-6 text-sm text-muted">
          Include the suburb and a short description of the work.
        </p>
        <ContactForm />
      </div>
          </div>
  );
}
