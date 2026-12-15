export const site = {
  name: "La Petite Agency",
  // Set NEXT_PUBLIC_CONTACT_EMAIL in .env.local; used by the contact form.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@example.com",
  // International format, digits only, no "+" (e.g. 212600000000).
  // Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local; WhatsApp option is hidden if empty.
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
};

export const services = [
  { key: "websites", href: "/websites" },
  { key: "designs", href: "/designs" },
  { key: "branding", href: "/branding" },
] as const;

export const steps = ["discover", "design", "build", "launch"] as const;
