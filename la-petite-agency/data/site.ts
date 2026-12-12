export const site = {
  name: "La Petite Agency",
  // Set NEXT_PUBLIC_CONTACT_EMAIL in .env.local; used by the contact form.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@example.com",
  // International format, digits only, no "+" (e.g. 212600000000).
  // Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local; WhatsApp option is hidden if empty.
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
};

export const services = [
  {
    title: "Websites",
    href: "/websites",
    text: "Fast, responsive sites built with Next.js, from marketing pages to full stores.",
    items: ["Design to code", "E-commerce", "Animation and 3D", "SEO and performance"],
  },
  {
    title: "Designs",
    href: "/designs",
    text: "Interfaces and design systems that stay consistent as the product grows.",
    items: ["UI and UX design", "Dashboards", "Prototypes", "Design systems"],
  },
  {
    title: "Branding",
    href: "/branding",
    text: "Identities that make a small brand impossible to skip.",
    items: ["Logo and identity", "Visual language", "Brand guidelines", "Social assets"],
  },
];

export const steps = [
  { title: "Discover", text: "We learn your goals, audience and constraints." },
  { title: "Design", text: "Concepts, then refined screens you can react to." },
  { title: "Build", text: "Production-ready code with motion and polish." },
  { title: "Launch", text: "Testing, handover and support after go-live." },
];
