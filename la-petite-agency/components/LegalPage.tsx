import { getT } from "@/lib/i18n/server";

export default async function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}) {
  const { t } = await getT();
  return (
    <main className="px-6 md:px-20 pt-40 pb-20 text-white max-w-4xl">
      <h1 className="text-5xl md:text-7xl font-bold mb-4">{title}</h1>
      <p className="text-sm text-gray-400 mb-12">{t("legal.lastUpdated", { date: updated })}</p>
      <div className="space-y-10">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-2xl font-bold mb-3">{s.heading}</h2>
            <p className="text-gray-300 leading-relaxed">{s.body}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
