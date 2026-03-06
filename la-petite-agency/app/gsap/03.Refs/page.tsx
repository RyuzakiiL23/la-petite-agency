"use client";

import HeaderCard from "../_components/HeaderCard";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function Page() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const ball = ".bg-red-400";

      gsap.to(".bg-blue-400", {
        rotation: 360,
        duration: 4,
        repeat: -1, // infinite
        ease: "linear",
      });
      // ✅ SET INITIAL STATE (VERY IMPORTANT)
      gsap.set(ball, {
        y: -120, // start in the air
        scaleY: 1.1,
        scaleX: 0.9,
        transformOrigin: "bottom center",
      });

      const tl = gsap.timeline({
        repeat: -1,
      });

      tl
        // FALL (gravity)
        .to(ball, {
          y: 0,
          scaleY: 1,
          scaleX: 1,
          duration: 0.3,
          ease: "power4.in",
        })

        // SQUASH (impact on ground)
        .to(ball, {
          scaleY: 0.7,
          scaleX: 1.2,
          duration: 0.08,
          ease: "power2.out",
        })

        // LIFT OFF + STRETCH
        .to(ball, {
          y: -120,
          scaleY: 1.1,
          scaleX: 0.9,
          duration: 0.5,
          ease: "power2.out",
        });

      // NORMALIZE SHAPE IN AIR
      // .to(ball, {
      //   scaleX: 1,
      //   scaleY: 1,
      //   duration: 0.15,
      //   ease: "power1.out",
      // });
    },
    { scope: container },
  );

  const headerData = {
    title: (
      <>
        <span className="text-green-500">Targeting</span>{" "}
        <span className="text-[#58C4DC]">elements</span> Refs
      </>
    ),
    description: (
      <>
        In order to animate, we need to tell GSAP which elements we want to
        target. The React way to access elements is by using{" "}
        <span className="text-green-500 font-bold">Refs</span>
      </>
    ),
  };

  return (
    <div ref={container} className="min-h-screen px-10">
      <HeaderCard {...headerData} />

      <h1 className="text-4xl m-8">Refs:</h1>

      <div className="flex w-full relative">
        <div className="w-1/2 p-4 flex justify-center items-center">
          <div className="h-40 w-40 bg-blue-400 rounded-lg"></div>
        </div>

        <div className="w-1/2 p-4 flex justify-center items-end h-64">
          {/* GROUND */}
          <div className="relative">
            <div className="h-40 w-40 bg-red-400 rounded-full" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-2 bg-gray-700 rounded" />
          </div>
        </div>
      </div>
    </div>
  );
}
