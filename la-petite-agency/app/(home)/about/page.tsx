import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import Reveal from "@/components/About/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the team behind La Petite Agency: a small studio designing and building websites, interfaces and brands that are impossible to skip.",
};

const intro = [
  "At La Petite Agency, we're building the future of e-commerce and digital brands through innovative technology and user-centric design.",
  "Founded with a vision to empower businesses in the digital age, we combine powerful functionality with a seamless user experience.",
  "Our commitment to excellence drives us to keep evolving, so our clients stay ahead in a competitive digital marketplace.",
];

const team = [
  {
    name: "Omar Elhamrani",
    title: "Chief Executive Officer",
    tagline: "Visionary leader shaping the future of e-commerce",
    bio: "Omar leads the agency with a passionate vision for transforming e-commerce. Combining expertise in business strategy with deep technical knowledge, he drives the company's direction and growth. His commitment to innovation and user-centered design sets the standard for everything we ship.",
    linkedin: "https://www.linkedin.com/in/omar-el-hamrani/",
    github: "https://github.com/RyuzakiiL23",
  },
  {
    name: "Hamza Chaoui",
    title: "Co-founder",
    tagline: "Technical visionary driving our innovative solutions",
    bio: "As co-founder, Hamza brings extensive technical expertise and innovative vision. His background in software engineering and system architecture has been instrumental in building robust, scalable infrastructure. His leadership in technical strategy keeps us at the forefront of e-commerce technology.",
    linkedin: "https://www.linkedin.com/in/hamza-ichaoui-2b2561244/",
    github: "https://github.com/hamza-25",
  },
];

const expertise = [
  {
    title: "Innovation at Core",
    text: "Leveraging cutting-edge technology to create future-proof e-commerce solutions that drive business growth.",
  },
  {
    title: "Customer-First Approach",
    text: "Every feature and decision is guided by our commitment to delivering exceptional user experiences.",
  },
  {
    title: "Enterprise-Grade Platform",
    text: "Built for reliability, security and scalability to support businesses of all sizes.",
  },
];

export default function AboutPage() {
  return (
    <main className="text-white">
      {/* Hero (stays pinned while the body scrolls over it) */}
      <div className="h-full w-full mb-20 flex justify-center sticky top-24 md:top-10">
        <div className="flex flex-col items-center mx-auto text-7xl md:text-9xl font-bold">
          <h1 className="sr-only">About La Petite Agency</h1>
          <div aria-hidden className="text-white">
            ABOUT
          </div>
          <div aria-hidden className="text-white">
            US
          </div>
          <div className="relative md:w-[490px] w-[280px] md:h-32 h-24 mb-10">
            <Image
              src="/images/CreativeOriginalBold.png"
              alt=""
              fill
              priority
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="relative overflow-hidden bg-[#0b0913]">
        {/* Ambient glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 -right-40 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/20 blur-[160px]"
        />

        {/* Intro */}
        <section className="relative px-6 md:px-20 pt-24 pb-24 border-b border-white/10">
          <Reveal>
            <p className="font-mono text-sm text-primary mb-6">/ ABOUT US</p>
            <h2 className="text-5xl md:text-8xl font-bold leading-[0.95] tracking-tight">
              Building the
              <br />
              future of <span className="text-primary italic">e-commerce.</span>
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {intro.map((p, i) => (
              <Reveal key={i} delay={0.1 * (i + 1)}>
                <div className="border-t border-white/20 pt-6">
                  <span className="text-primary font-mono text-sm">
                    0{i + 1}
                  </span>
                  <p className="mt-3 text-lg text-gray-300 leading-relaxed">
                    {p}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="relative px-6 md:px-20 py-24 border-b border-white/10">
          <Reveal>
            <h2 className="text-4xl md:text-6xl font-bold mb-16">The team</h2>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-2">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={0.15 * i}>
                <article className="group relative h-full rounded-2xl border border-white/20 p-8 md:p-10 overflow-hidden hover:border-primary transition-colors">
                  <span
                    aria-hidden
                    className="absolute -right-4 -top-10 text-[12rem] leading-none font-bold text-white/[0.04] select-none group-hover:text-primary/10 transition-colors"
                  >
                    {m.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>

                  <div className="relative">
                    <p className="font-mono text-sm text-primary mb-3">
                      {m.title}
                    </p>
                    <h3 className="text-4xl md:text-5xl font-bold mb-3">
                      {m.name}
                    </h3>
                    <p className="text-gray-400 italic mb-6">{m.tagline}</p>
                    <p className="text-gray-300 leading-relaxed mb-8">
                      {m.bio}
                    </p>

                    <div className="flex gap-3">
                      <Link
                        href={m.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${m.name} on LinkedIn`}
                        className="grid h-11 w-11 place-items-center rounded-full border border-white/30 hover:bg-primary hover:border-primary hover:text-black transition-all"
                      >
                        <FaLinkedinIn />
                      </Link>
                      <Link
                        href={m.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${m.name} on GitHub`}
                        className="grid h-11 w-11 place-items-center rounded-full border border-white/30 hover:bg-primary hover:border-primary hover:text-black transition-all"
                      >
                        <FaGithub />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Why choose us */}
        <section className="relative px-6 md:px-20 py-24">
          <Reveal>
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              Why choose us
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mb-16">
              We combine technical excellence with business insight to deliver
              exceptional e-commerce solutions.
            </p>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-3">
            {expertise.map((e, i) => (
              <Reveal key={e.title} delay={0.12 * i}>
                <div className="h-full border-t border-white/20 pt-6">
                  <span className="text-primary font-mono text-sm">
                    0{i + 1}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold mt-2 mb-3">
                    {e.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">{e.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-24 flex justify-center">
              <Link
                href="/contact"
                className="flex gap-2 items-center px-6 py-3 rounded-full font-semibold border border-white hover:bg-primary hover:border-primary hover:text-black transition-all"
              >
                Start a project <FaArrowRight />
              </Link>
            </div>
          </Reveal>
        </section>
      </div>
    </main>
  );
}
