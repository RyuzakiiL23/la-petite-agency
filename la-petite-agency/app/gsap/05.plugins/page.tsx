"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import MorphSVGPlugin from "gsap/MorphSVGPlugin";
import DrawSVGPlugin from "gsap/DrawSVGPlugin";

gsap.registerPlugin(
  useGSAP,
  ScrollTrigger,
  SplitText,
  MorphSVGPlugin,
  DrawSVGPlugin
);

export default function GSAPPluginsShowcase() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      /* ──────────────────────────────
         1️⃣ MorphSVG
      ────────────────────────────── */
      gsap.to(".morph-circle", {
        morphSVG: ".morph-star",
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });

      /* ──────────────────────────────
         2️⃣ DrawSVG
      ────────────────────────────── */
      gsap.fromTo(
        ".draw-path",
        { drawSVG: "0%" },
        {
          drawSVG: "100%",
          duration: 3,
          repeat: -1,
          ease: "power1.inOut",
        }
      );

      /* ──────────────────────────────
         3️⃣ SplitText
      ────────────────────────────── */
      const split = new SplitText(".split-title", {
        type: "chars",
      });

      gsap.from(split.chars, {
        y: 40,
        opacity: 0,
        rotateX: -90,
        stagger: 0.05,
        duration: 0.8,
        repeat: -1,
        repeatDelay: 2,
        ease: "back.out(1.7)",
      });

      /* ──────────────────────────────
         4️⃣ ScrollTrigger (scrub)
      ────────────────────────────── */
      gsap.to(".scroll-box", {
        x: 400,
        rotation: 360,
        scrollTrigger: {
          trigger: ".scroll-section",
          start: "top center",
          end: "bottom center",
          scrub: 1,
          markers: true,
        },
      });

      /* ──────────────────────────────
         5️⃣ Timeline
      ────────────────────────────── */
      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1,
      });

      tl.to(".timeline-box", {
        x: 200,
        backgroundColor: "#22c55e",
        duration: 1,
        ease: "elastic.out(1, 0.5)",
      })
        .to(".timeline-box", {
          y: 100,
          rotation: 180,
          backgroundColor: "#ef4444",
          duration: 1,
          ease: "bounce.out",
        })
        .to(".timeline-box", {
          x: 0,
          y: 0,
          rotation: 0,
          backgroundColor: "#3b82f6",
          duration: 1,
          ease: "power2.inOut",
        });

      /* ──────────────────────────────
         6️⃣ Stagger
      ────────────────────────────── */
      gsap.to(".stagger-box", {
        y: -30,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        stagger: 0.2,
        ease: "power1.inOut",
      });

      /* ──────────────────────────────
         7️⃣ Elastic Bounce
      ────────────────────────────── */
      gsap.to(".bounce-box", {
        y: -50,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "elastic.out(1, 0.3)",
      });

      // CLEANUP (VERY IMPORTANT)
      return () => {
        split.revert();
        ScrollTrigger.getAll().forEach(t => t.kill());
      };
    },
    { scope: container }
  );

  return (
    <div ref={container} className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          GSAP Premium Plugins Showcase
        </h1>

        {/* MorphSVG */}
        <section className="mb-16 bg-gray-800 p-8 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4 text-blue-400">
            1. MorphSVG
          </h2>
          <div className="flex justify-center">
            <svg width="200" height="200" viewBox="0 0 200 200">
              <circle
                className="morph-circle"
                cx="100"
                cy="100"
                r="50"
                fill="#3b82f6"
              />
              <polygon
                className="morph-star"
                points="100,30 120,80 170,90 130,120 140,170 100,145 60,170 70,120 30,90 80,80"
                fill="#3b82f6"
                style={{ visibility: "hidden" }}
              />
            </svg>
          </div>
        </section>

        {/* DrawSVG */}
        <section className="mb-16 bg-gray-800 p-8 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4 text-green-400">
            2. DrawSVG
          </h2>
          <svg width="400" height="200">
            <path
              className="draw-path"
              d="M 50 100 Q 100 50 150 100 T 250 100 Q 300 150 350 100"
              stroke="#22c55e"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </section>

        {/* SplitText */}
        <section className="mb-16 bg-gray-800 p-8 rounded-lg text-center">
          <h2 className="text-2xl font-semibold mb-4 text-purple-400">
            3. SplitText
          </h2>
          <h3 className="split-title text-5xl font-bold text-purple-400">
            PREMIUM GSAP
          </h3>
        </section>

        {/* ScrollTrigger */}
        <section className="scroll-section mb-16 bg-gray-800 p-8 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4 text-yellow-400">
            4. ScrollTrigger
          </h2>
          <div className="h-96 relative overflow-hidden">
            <div className="scroll-box w-20 h-20 bg-yellow-400 absolute top-1/2 -translate-y-1/2 rounded-lg" />
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-16 bg-gray-800 p-8 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4 text-red-400">
            5. Timeline
          </h2>
          <div className="h-64 relative">
            <div className="timeline-box w-20 h-20 bg-blue-500 absolute rounded-lg" />
          </div>
        </section>

        {/* Stagger */}
        <section className="mb-16 bg-gray-800 p-8 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4 text-pink-400">
            6. Stagger
          </h2>
          <div className="flex justify-center gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="stagger-box w-16 h-16 bg-pink-500 rounded-lg"
              />
            ))}
          </div>
        </section>

        {/* Elastic */}
        <section className="mb-16 bg-gray-800 p-8 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4 text-cyan-400">
            7. Elastic Ease
          </h2>
          <div className="flex justify-center">
            <div className="bounce-box w-20 h-20 bg-cyan-500 rounded-lg" />
          </div>
        </section>
      </div>
    </div>
  );
}
