import type { Metadata } from "next";
import Link from "@/components/LocaleLink";
import { FaArrowRight } from "react-icons/fa6";
import { services } from "@/data/site";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("meta.titles.services") };
}

export default async function ServicesPage() {
  const { t } = await getT();
  const steps = t("services.steps", { returnObjects: true }) as unknown as {
    title: string;
    text: string;
  }[];

  return (
    <main className="px-6 md:px-20 pt-40 pb-20 text-white">
      <h1 className="text-6xl md:text-8xl font-bold mb-6">{t("services.heading")}</h1>
      <p className="text-lg text-gray-300 max-w-2xl mb-16">
        {t("services.intro")}
      </p>

      <div className="grid gap-8 md:grid-cols-3">
        {services.map((s) => {
          const items = t(`services.list.${s.key}.items`, {
            returnObjects: true,
          }) as unknown as string[];
          return (
            <Link
              key={s.key}
              href={s.href}
              className="group rounded-2xl border border-white/20 p-8 hover:border-primary transition-colors"
            >
              <h2 className="text-3xl font-bold mb-3 flex items-center gap-3">
                {t(`services.list.${s.key}.title`)}
                <FaArrowRight className="rtl:-scale-x-100 text-xl opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </h2>
              <p className="text-gray-300 mb-6">{t(`services.list.${s.key}.text`)}</p>
              <ul className="space-y-2 text-sm text-gray-400">
                {items.map((i) => (
                  <li key={i}>– {i}</li>
                ))}
              </ul>
            </Link>
          );
        })}
      </div>

      <Link
        href="/hosting"
        className="group mt-8 block rounded-2xl border border-white/20 p-8 hover:border-primary transition-colors"
      >
        <h2 className="text-3xl font-bold mb-3 flex items-center gap-3">
          {t("services.hosting.title")}
          <FaArrowRight className="rtl:-scale-x-100 text-xl opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
        </h2>
        <p className="text-gray-300 max-w-2xl">{t("services.hosting.text")}</p>
      </Link>

      <h2 className="text-4xl md:text-5xl font-bold mt-32 mb-10">{t("services.howWeWork")}</h2>
      <ol className="grid gap-8 md:grid-cols-4">
        {steps.map((p, i) => (
          <li key={p.title} className="border-t border-white/20 pt-6">
            <span className="text-primary font-mono text-sm">0{i + 1}</span>
            <h3 className="text-2xl font-bold mt-2 mb-2">{p.title}</h3>
            <p className="text-gray-400">{p.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-24 flex justify-center">
        <Link
          href="/contact"
          className="flex gap-2 items-center px-6 py-3 rounded-full font-semibold border border-white hover:bg-primary hover:border-primary hover:text-black transition-all"
        >
          {t("services.cta")} <FaArrowRight className="rtl:-scale-x-100" />
        </Link>
      </div>
    </main>
  );
}
