import type { WorkItem } from "@/types/works";
import Image from "next/image";
import React from "react";
import { getT } from "@/lib/i18n/server";
import { localizeWork } from "@/lib/i18n/works";

export default async function WorkDetail({ work: rawWork }: { work: WorkItem }) {
  const { t } = await getT();
  const work = localizeWork(t, rawWork);

  const {
    "The challenge": challenge,
    "The work": description,
    "The result": result,
    image,
  } = work;

  return (
    <div className="bg-[#0b0913] min-h-screen">
      {/* Hero Section */}
      <div className="h-full w-full mb-20 flex justify-center sticky top-0">
        <div className="h-40 flex justify-center md:h-90 w-full relative">
          <Image
            src={image.hero}
            alt={t("works.detail.heroAlt", { title: work.title })}
            fill
            style={{ objectFit: "contain" }}
            className="pt-30 md:p-30"
          />
        </div>
      </div>

      {/* Content Sections */}
      <div className="relative bg-[#0b0913] px-4 md:px-20 py-20 space-y-32">
        {/* Challenge Section */}
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              {t("works.detail.challenge")}
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">{challenge}</p>
          </div>
          <div className="relative w-full rounded-2xl overflow-hidden">
            <Image
              src={image.challenge[0]}
              alt={t("works.detail.challengeAlt")}
              width={1920}
              height={1080}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="w-full h-auto block hover:scale-105 transition-transform duration-700"
            />
          </div>
        </section>

        {/* The Work Section */}
        <section className="space-y-12">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {t("works.detail.work")}
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              {description}
            </p>
          </div>

          {/* Only using result images for the work section */}
          <div className="grid md:grid-cols-2 gap-6 items-start">
            {image.work.map((img, index) => (
              <div
                key={index}
                className="relative w-full rounded-xl overflow-hidden group"
              >
                <Image
                  src={img}
                  alt={t("works.detail.workAlt", { n: index + 1 })}
                  width={1920}
                  height={1080}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="w-full h-auto block group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Result Section */}
        <section className="space-y-12">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {t("works.detail.result")}
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">{result}</p>
          </div>

          {/* Only using result images that aren't the hero */}
          <div className="grid gap-4 w-full">
            {" "}
            {/* Added w-full to ensure grid spans container */}
            {image.result.map((img, index) => (
              <div
                key={index}
                className="relative w-full rounded-lg overflow-hidden"
              >
                <Image
                  src={img}
                  alt={t("works.detail.resultAlt", { n: index + 1 })}
                  width={1920}
                  height={1080}
                  sizes="100vw"
                  className="w-full h-auto block"
                  quality={90}
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
