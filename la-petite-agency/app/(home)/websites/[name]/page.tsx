import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { works } from "@/data/works";
import WorkDetail from "@/components/WorkDetail";
import { getT } from "@/lib/i18n/server";
import { localizeWork } from "@/lib/i18n/works";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return works.websites.map((w) => ({ name: w.page }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const work = works.websites.find((w) => w.page === name);
  const { t } = await getT();
  return {
    title: work ? localizeWork(t, work).title : t("meta.titles.notFound"),
  };
}

export default async function Page({ params }: Props) {
  const { name } = await params;
  const work = works.websites.find((w) => w.page === name);
  if (!work) notFound();
  return <WorkDetail work={work} />;
}
