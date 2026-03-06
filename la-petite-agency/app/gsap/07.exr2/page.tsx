"use client";
import "./exr2.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(useGSAP, SplitText);

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLUListElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(() => {
    const panel = panelRef.current!;
    const text = textRef.current!;
    const split = SplitText.create(text, { type: "words" });

    // INITIAL STATES
    gsap.set(panel, {
      height: 0,
      overflow: "hidden",
    });

    gsap.set(split.words, {
      y: 120,
      color: "#563A9C"
    });

    // TIMELINE
    const tl = gsap.timeline({ paused: true });

    tl.to(panel, {
      height: "100vh", // ✅ explicit value
      duration: 1,
      ease: "power4.inOut",
    })
      .to(
        split.words,
        {
          y: 0,
          stagger: 0.1,
          duration: 1,
          ease: "power4.out",
        },
        "-=0.5"
      );

    tlRef.current = tl;

  }, []);

  useEffect(() => {
    if (!tlRef.current) return;

    if (menuOpen) {
      tlRef.current.play();
    } else {
      tlRef.current.reverse();
    }
  }, [menuOpen]);

  return (
    <>
      <button
        onClick={() => setMenuOpen((v) => !v)}
        className="fixed top-6 right-6 z-50 bg-black text-white px-4 py-2 rounded"
      >
        {menuOpen ? "Close" : "Open"}
      </button>

      <div
        ref={panelRef}
        className="w-full h-0 bg-[#73ff00]"
      >
        <ul
          ref={textRef}
          className="text-9xl font-semibold p-20"
        >
          <li className="overflow-hidden text-transparent">text1</li>
          <li className="overflow-hidden text-transparent">text2</li>
          <li className="overflow-hidden text-transparent">text3</li>
          <li className="overflow-hidden text-transparent">text4</li>
        </ul>
      </div>
    </>
  );
}
