import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaArrowUpRightFromSquare } from "react-icons/fa6";
import Reveal from "@/components/About/Reveal";
import { works } from "@/data/works";

type Category = keyof typeof works;

const labels: Record<Category, { name: string; blurb: string }> = {
  websites: {
    name: "Websites",
    blurb: "Fast, responsive sites and stores built to turn visitors into customers.",
  },
  designs: {
    name: "Designs",
    blurb: "Interfaces and design systems that stay consistent as the product grows.",
  },
  branding: {
    name: "Branding",
    blurb: "Identities that make a small brand impossible to skip.",
  },
};

export default function WorkGrid({
  category,
  preview = false,
}: {
  category: Category;
  /** Landing-page mode: compact heading, first two projects, link to the full page. */
  preview?: boolean;
}) {
  const all = works[category];
  const items = preview ? all.slice(0, 2) : all;
  const { name, blurb } = labels[category];

  return (
    <div className="relative overflow-hidden text-white">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -right-40 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/20 blur-[160px]"
      />

      {/* Intro */}
      {preview ? (
        <section className="relative px-6 md:px-20 pt-24 pb-4">
          <Reveal className="flex flex-wrap items-end justify-between gap-6 border-t border-white/20 pt-8">
            <div>
              <p className="font-mono text-sm text-primary mb-4">
                / {name.toUpperCase()}
              </p>
              <h2 className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight">
                Selected{" "}
                <span className="text-primary italic">{name.toLowerCase()}.</span>
              </h2>
            </div>
            <p className="text-gray-300 max-w-md">{blurb}</p>
          </Reveal>
        </section>
      ) : (
        <section className="relative px-6 md:px-20 pt-24 pb-16 border-b border-white/10">
          <Reveal>
            <p className="font-mono text-sm text-primary mb-6">
              / {name.toUpperCase()} — {String(items.length).padStart(2, "0")} PROJECTS
            </p>
            <h2 className="text-5xl md:text-8xl font-bold leading-[0.95] tracking-tight">
              Selected <span className="text-primary italic">{name.toLowerCase()}.</span>
            </h2>
            <p className="mt-8 text-lg text-gray-300 max-w-2xl">{blurb}</p>
          </Reveal>
        </section>
      )}

      {/* Projects */}
      <section className={`relative px-6 md:px-20 ${preview ? "pt-12 pb-8" : "py-24"}`}>
        <div className="grid gap-10 md:grid-cols-2">
          {items.map((item, i) => {
            const [project, ...rest] = item.title.split(" – ");
            const tagline = rest.join(" – ");
            const cover = item.image.result[0];

            return (
              <Reveal key={item.page} delay={0.1 * (i % 2)}>
                <Link
                  href={`/${category}/${item.page}`}
                  className="group block h-full rounded-2xl border border-white/20 p-4 hover:border-primary transition-colors"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-white/5">
                    {cover && (
                      <Image
                        src={cover}
                        alt={item.title}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      />
                    )}
                    <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-[#0b0913]/80 backdrop-blur opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                      <FaArrowUpRightFromSquare className="text-sm" />
                    </span>
                  </div>

                  <div className="px-3 pt-6 pb-4">
                    <div className="flex items-center gap-3 font-mono text-sm text-primary mb-3">
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      {tagline && <span className="text-gray-400">{tagline}</span>}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold mb-3 flex items-center gap-3">
                      {project}
                      <FaArrowRight className="text-xl opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </h3>
                    <p className="line-clamp-3 text-gray-300 leading-relaxed">
                      {item["The result"]}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className={`${preview ? "mt-16" : "mt-24"} flex justify-center`}>
            <Link
              href={preview ? `/${category}` : "/contact"}
              className="flex gap-2 items-center px-6 py-3 rounded-full font-semibold border border-white hover:bg-primary hover:border-primary hover:text-black transition-all"
            >
              {preview ? `View all ${name.toLowerCase()}` : "Start a project"}{" "}
              <FaArrowRight />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
