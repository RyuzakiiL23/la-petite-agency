import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("legal.terms.title") };
}

export default async function Page() {
  const { t } = await getT();
  return (
    <LegalPage
      title={t("legal.terms.title")}
      updated={t("legal.updated")}
      sections={t("legal.terms.sections", { returnObjects: true }) as unknown as { heading: string; body: string }[]}
    />
  );
}
