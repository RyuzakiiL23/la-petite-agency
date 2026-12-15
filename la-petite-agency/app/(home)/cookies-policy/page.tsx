import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("legal.cookies.title") };
}

export default async function Page() {
  const { t } = await getT();
  return (
    <LegalPage
      title={t("legal.cookies.title")}
      updated={t("legal.updated")}
      sections={t("legal.cookies.sections", { returnObjects: true }) as unknown as { heading: string; body: string }[]}
    />
  );
}
