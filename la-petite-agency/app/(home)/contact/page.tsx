import type { Metadata } from "next";
import ContactForm from "@/components/Contact/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main className="px-6 md:px-20 pt-40 pb-20 text-white grid gap-16 lg:grid-cols-2">
      <div>
        <h1 className="text-6xl md:text-8xl font-bold mb-6">Let&apos;s talk</h1>
        <p className="text-lg text-gray-300 max-w-md mb-8">
          Tell us what you&apos;re building. We reply within two working days.
        </p>
        <a href={`mailto:${site.email}`} className="text-xl underline">
          {site.email}
        </a>
      </div>
      <ContactForm />
    </main>
  );
}
