"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function HoverClickDemo() {
  const boxRef = useRef<HTMLDivElement>(null);
  const secRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const box = boxRef.current!;
    const ctx = gsap.context(() => {
      /* -----------------------------
         HOVER ANIMATION
      ----------------------------- */
      const hoverTl = gsap.timeline({ paused: true });

      hoverTl.to(box, {
        scale: 1.15,
        rotation: 5,
        duration: 0.3,
        ease: "power2.out",
      });

      hoverTl.to(".test", {
        scale: 1.15
      })
      /* -----------------------------
         CLICK ANIMATION
      ----------------------------- */
      const clickTl = gsap.timeline({ paused: true });

      clickTl
        .to(box, {
          scale: 0.9,
          duration: 0.1,
          ease: "power2.out",
        })
        .to(box, {
          scale: 1,
          rotation: "+=360",
          duration: 0.6,
          ease: "power2.inOut",
        });

      /* -----------------------------
         EVENTS
      ----------------------------- */
      const onEnter = () => hoverTl.play();
      const onLeave = () => hoverTl.reverse();
      const onClick = () => clickTl.restart();

      box.addEventListener("mouseenter", onEnter);
      box.addEventListener("mouseleave", onLeave);
      box.addEventListener("click", onClick);

      /* -----------------------------
         CLEANUP
      ----------------------------- */
      return () => {
        box.removeEventListener("mouseenter", onEnter);
        box.removeEventListener("mouseleave", onLeave);
        box.removeEventListener("click", onClick);
      };
    }, boxRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div
        ref={boxRef}
        className="w-32 h-32 bg-blue-500 rounded-xl cursor-pointer flex items-center justify-center text-white font-bold"
      >
        Hover / Click
      </div>

      <div
      ref={secRef}
        className="test w-32 h-32 bg-blue-500 rounded-xl cursor-pointer flex items-center justify-center text-white font-bold"
      >
        Hover / Click
      </div>
    </div>
  );
}
