import type { Metadata } from "next";
import ContactForm from "@/components/Contact/ContactForm";
import { site } from "@/data/site";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("meta.titles.contact") };
}

export default async function ContactPage() {
  const { t } = await getT();
  return (
    <main className="px-6 md:px-20 pt-40 pb-20 text-white grid gap-16 lg:grid-cols-2">
      <div>
        <h1 className="text-6xl md:text-8xl font-bold mb-6">{t("contact.heading")}</h1>
        <p className="text-lg text-gray-300 max-w-md mb-8">
          {t("contact.intro")}
        </p>
        <a href={`mailto:${site.email}`} className="text-xl underline">
          {site.email}
        </a>
      </div>
      <ContactForm />
    </main>
  );
}
