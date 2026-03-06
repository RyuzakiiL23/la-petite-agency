"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, SplitText);

export default function SplitTextPage() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const split = new SplitText(".title", {
        type: "chars",
      });

      gsap.from(split.chars, {
        y: 40,
        opacity: 0,
        stagger: 0.05,
        duration: 0.6,
        ease: "power3.out",
      });
    },
    { scope: container }
  );

  return (
    <div
      ref={container}
      className="min-h-screen flex items-center justify-center bg-black"
    >
      <h1 className="title text-5xl font-bold text-white">
        Hello SplitText
      </h1>
    </div>
  );
}
