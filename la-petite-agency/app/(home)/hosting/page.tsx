import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/LocaleLink";
import { FaArrowRight } from "react-icons/fa6";
import Reveal from "@/components/About/Reveal";
import HeroFilm from "@/components/Works/HeroFilm";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  const title = t("meta.titles.hosting");
  const description = t("meta.hostingDescription");
  return {
    title,
    description,
    openGraph: { title, description, images: ["/images/deploy/share-image.jpg"] },
  };
}

// One per step, in the same order as hosting.steps in the locale files.
const images = [
  "01-ready",
  "02-github",
  "03-docker",
  "04-ssh-firewall",
  "05-server",
  "06-nginx",
  "07-domain-ssl",
  "08-online",
  "09-google",
];

type Step = { tool: string; title: string; text: string; alt: string; note?: string };

export default async function HostingPage() {
  const { t } = await getT();
  const steps = t("hosting.steps", { returnObjects: true }) as unknown as Step[];

  return (
    <div>
      {/* hero */}
      <HeroFilm src="/videos/deploy-film-web.mp4" />

      {/* Body */}
      <div className="relative overflow-hidden bg-[#0b0913] text-white">
        {/* Intro */}
        <section className="relative px-6 md:px-20 pt-24 pb-16 border-b border-white/10">
          <Reveal>
            <p className="font-mono text-sm text-primary mb-6">{t("hosting.label")}</p>
            <h1 className="text-5xl md:text-8xl font-bold leading-[0.95] tracking-tight">
              {t("hosting.heading")}{" "}
              <span className="text-primary italic">{t("hosting.accent")}</span>
            </h1>
            <p className="mt-8 text-lg text-gray-300 max-w-2xl">{t("hosting.intro")}</p>
          </Reveal>
        </section>

        {/* Steps: image and text side by side, sides alternating */}
        <ol className="relative mx-auto max-w-7xl px-6 md:px-20 py-24 space-y-24 md:space-y-32">
          {steps.map((step, i) => (
            <li key={images[i]}>
              <Reveal className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
                <figure className={i % 2 ? "md:order-2" : undefined}>
                  <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/20">
                    <Image
                      src={`/images/deploy/${images[i]}.jpg`}
                      alt={step.alt}
                      fill
                      sizes="(min-width: 1280px) 528px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  {step.note && (
                    <figcaption className="mt-3 font-mono text-sm text-gray-400">
                      {step.note}
                    </figcaption>
                  )}
                </figure>

                <div>
                  <div className="flex items-center gap-3 font-mono text-sm mb-4">
                    <span className="text-primary">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-gray-400">{step.tool}</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight">
                    {step.title}
                  </h2>
                  <p className="mt-6 text-lg text-gray-300 leading-relaxed max-w-md">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Closing */}
        <section className="relative px-6 md:px-20 py-32 md:py-48 border-t border-white/10">
          <Image
            src="/images/deploy/wall-of-pages.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <Reveal className="relative flex flex-col items-center gap-12 text-center">
            <h2 className="text-5xl md:text-8xl font-bold leading-[0.95] tracking-tight">
              {t("hosting.closing")}{" "}
              <span className="text-primary italic">{t("hosting.closingAccent")}</span>
            </h2>
            <Link
              href="/contact"
              className="flex gap-2 items-center px-6 py-3 rounded-full font-semibold border border-white hover:bg-primary hover:border-primary hover:text-black transition-all"
            >
              {t("works.startProject")} <FaArrowRight className="rtl:-scale-x-100" />
            </Link>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
