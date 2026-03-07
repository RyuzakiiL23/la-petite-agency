"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { FaArrowRight } from "react-icons/fa6";
import { works } from "@/data/works";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function Websites() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const websites = works.websites;
  const path = usePathname();

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = sectionRef.current.querySelectorAll(".image-card");

    gsap.fromTo(
      cards,
      { opacity: 0, y: 50, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      },
    );
  }, []);

  return (
    <section ref={sectionRef} className="py-16 px-6 md:px-20 text-white">
      <h2 className="text-6xl font-bold mb-12">Websites</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 px-[5vh]">
        {(websites.length > 2 && path !== "/websites"
          ? websites.slice(0, 2)
          : websites
        ).map((item, index) => (
          <div key={index} className="image-card overflow-hidden">
            <Link href={`/websites/${item.page}`}>
              <div className="relaiv">
                <Image
                  width={1000}
                  height={1000}
                  src={item.image.result[0]}
                  alt={item.title}
                  className="w-full aspect-[16/9] object-cover rounded-xl"
                />
              </div>
            </Link>
            <div className="p-4">
              <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
              <p className="line-clamp-3 text-lg">{item["The result"]}</p>
            </div>
          </div>
        ))}
      </div>
      <div
        className={`flex justify-center ${path === "/websites" ? "hidden" : ""} `}
      >
        <Link
          href={"/websites"}
          className="text-white flex gap-2 items-center cursor-pointer hover:bg-primary hover:text-black hover:border-black px-6 py-3 rounded-full font-semibold border border-white hover:bg-opacity-90 transition-all"
        >
          View More
          <FaArrowRight />
        </Link>
      </div>
    </section>
  );
}
