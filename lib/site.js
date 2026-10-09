export const site = {
  name: "Ntakazezulu Trading",
  shortName: "Ntakazezulu",
  tagline: "Paving, building and home services in Mthatha",
  description:
    "Ntakazezulu Trading is a local contractor in Mthatha offering paving, building, plumbing, cameras, aluminium, painting, solar, built-in systems and design ceilings.",
  address: {
    line1: "30 Ostritch Street",
    suburb: "Southernwood",
    city: "Mthatha",
    postalCode: "5099",
    province: "Eastern Cape",
  },
  email: "ntakazezulutrading@gmail.com",
  phones: [
    { label: "065 521 3160", tel: "0655213160", wa: "27655213160" },
    { label: "067 359 6093", tel: "0673596093", wa: "27673596093" },
  ],
  url: "https://ntakazezulutrading.vercel.app",
};

export const primaryPhone = site.phones[0];

export function mapsUrl() {
  const q = `${site.address.line1}, ${site.address.suburb}, ${site.address.city}, ${site.address.postalCode}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export function whatsappUrl(message) {
  const text = message || `Hi, I found ${site.name} online and would like a quote.`;
  return `https://wa.me/${primaryPhone.wa}?text=${encodeURIComponent(text)}`;
}

export const services = [
  {
    slug: "paving",
    title: "Paving",
    short: "Driveways, walkways and outdoor areas that last.",
    body: "We pave for homes and businesses — from a small path to a full driveway. Clean finish, proper base, and materials that hold up to Eastern Cape weather.",
  },
  {
    slug: "building",
    title: "Building",
    short: "Construction work and on-site project management.",
    body: "Building work from alterations to new structures. We keep the job organised so you know what is happening on site and what it will cost.",
  },
  {
    slug: "plumbing",
    title: "Plumbing",
    short: "Installations, leaks and everyday plumbing repairs.",
    body: "New fittings, burst pipes, geysers and general plumbing. Call if something is leaking or if you need a proper install, not a temporary patch.",
  },
  {
    slug: "camera-installation",
    title: "Camera installation",
    short: "Security cameras set up so you can actually see what is happening.",
    body: "We install CCTV for homes and business premises — camera placement, cabling and a system you can check from your phone.",
  },
  {
    slug: "aluminium",
    title: "Aluminium",
    short: "Windows, doors and custom aluminium work.",
    body: "Aluminium fabrication and fitting: doors, windows and related work that needs to look neat and operate smoothly.",
  },
  {
    slug: "painting",
    title: "Painting",
    short: "Interior and exterior painting.",
    body: "Prep, paint and finish for walls, ceilings and exteriors. We do the boring work — sanding, filling, masking — so the colour actually lasts.",
  },
  {
    slug: "solar",
    title: "Solar systems",
    short: "Solar installation and maintenance.",
    body: "Solar for load-shedding and lower electricity bills. We help with installation and upkeep so the system is usable, not just sitting on the roof.",
  },
  {
    slug: "built-in-systems",
    title: "Built-in systems",
    short: "Custom built-in cupboards and storage.",
    body: "Built-in cabinetry and fitted storage for kitchens, bedrooms and offices. Measured to the room, not a one-size unit from a catalogue.",
  },
  {
    slug: "design-ceilings",
    title: "Design ceilings",
    short: "Ceiling designs and finishing.",
    body: "Design ceilings and related finishes when you want the room to look finished, not just painted.",
  },
];

