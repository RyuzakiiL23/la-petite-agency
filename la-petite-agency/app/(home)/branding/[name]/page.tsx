import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { works } from "@/data/works";
import WorkDetail from "@/components/WorkDetail";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return works.branding.map((w) => ({ name: w.page }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const work = works.branding.find((w) => w.page === name);
  return { title: work?.title ?? "Not found" };
}

export default async function Page({ params }: Props) {
  const { name } = await params;
  const work = works.branding.find((w) => w.page === name);
  if (!work) notFound();
  return <WorkDetail work={work} />;
}
