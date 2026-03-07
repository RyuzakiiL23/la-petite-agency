"use client";
import { works } from "@/data/works";
import Image from "next/image";
import { usePathname } from "next/navigation";
import React from "react";

export default function Page() {
  const path = usePathname().split("/").pop();
  const work = works.websites.find((work) => work.page === path);

  if (!work) return null;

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
            alt="image"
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
              The Challenge
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">{challenge}</p>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden">
            <Image
              src={image.challenge[0]}
              alt="Challenge visualization"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </section>

        {/* The Work Section */}
        <section className="space-y-12">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              The Work
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              {description}
            </p>
          </div>

          {/* Only using result images for the work section */}
          <div className="grid md:grid-cols-2 gap-6">
            {image.work.map((img, index) => (
              <div
                key={index}
                className="relative h-[400px] rounded-xl overflow-hidden group"
              >
                <Image
                  src={img}
                  alt={`Work showcase ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Result Section */}
        <section className="space-y-12">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              The Result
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
                // Use aspect-ratio classes to give the container a height if it doesn't have one
                className="relative aspect-video w-full rounded-lg overflow-hidden"
              >
                <Image
                  src={img}
                  alt={`Result showcase ${index + 1}`}
                  width={1920}
                  height={1080}
                  className="w-full h-auto"
                  quality={90} // Increase from default 75 to 90 or 100
                />
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-gray-800">
          {[
            { label: "Design System", value: "50+" },
            { label: "Screens", value: "24" },
            { label: "Components", value: "120+" },
            { label: "Iterations", value: "8" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </section>

        {/* Featured Showcase - Using remaining result images */}
        <section className="space-y-8">
          <h2 className="text-3xl font-bold text-white">Featured Designs</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {image.result.slice(4, 6).map((img, index) => (
              <div
                key={index}
                className="relative h-[400px] rounded-2xl overflow-hidden"
              >
                <Image
                  src={img}
                  alt={`Featured design ${index + 1}`}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
