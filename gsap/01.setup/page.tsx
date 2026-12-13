"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";
import SyntaxHighlighter from "react-syntax-highlighter";
import HeaderCard from "../_components/HeaderCard";

gsap.registerPlugin(useGSAP); // register the hook to avoid React version discrepancies

export default function Setup() {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.to(".box", {
        rotation: 360,
        duration: 2,
        repeat: -1,
        ease: "linear",
      }); // <-- automatically reverted
    },
    { scope: container }
  );

  const codeString = `
  "use client";
  
  import { useRef } from "react";
  import gsap from "gsap";
  import { useGSAP } from "@gsap/react";

  gsap.registerPlugin(useGSAP); // register the hook to avoid React version discrepanciesfdalkjfaldkjfalkjdfalkj

  export default function Setup() {
    const container = useRef<HTMLDivElement>(null);
    useGSAP(
      () => {
        gsap.to(".box", {
          rotation: 360,
          duration: 4,
          repeat: -1,
          ease: "linear",
        }); // <-- automatically reverted
      },
      { scope: container }
    );

    return (
      <div ref={container} className="mx-auto">
        <div className="box w-96 h-96 bg-blue-500 rounded-lg"></div>
      </div>
    );
  }`;

  useGSAP(
    () => {
      gsap.to(".box", {
        rotation: 360,
        duration: 4,
        repeat: -1, // infinite
        ease: "linear",
      });
    },
    { scope: container }
  );

  const headerData = {
  title: (
    <>
      <span className="text-green-500">GSAP</span>{" "}
      <span className="text-[#58C4DC]">React</span> Setup
    </>
  ),
  description: (
    <>
      This example demonstrates how to set up GSAP with React using the{" "}
      <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">
        useGSAP
      </code>{" "}
      hook from the{" "}
      <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">
        @gsap/react
      </code>{" "}
      package. The animation rotates a blue box indefinitely.
    </>
  ),
};

  
  return (
    <div className="min-h-screen w-full relative ">
      <HeaderCard {...headerData} />

      <div className="p-4">
        <h1 className="text-4xl m-8">useGSAP() Hook 💚</h1>
        <p className="text-lg m-8">
          GSAP itself is completely framework-agnostic and can be used in any JS
          framework without any special wrappers or dependencies. However, this
          hook solves a few React-specific friction points for you so that you
          can just focus on the fun stuff. 🤘🏻 useGSAP() is a drop-in replacement
          for useEffect() or useLayoutEffect() that automatically handles
          cleanup using gsap.context(). Cleanup is important in React and
          Context makes it simple. Import the useGSAP() hook from @gsap/react
          and you&apos;re good to go! All GSAP animations, ScrollTriggers,
          Draggables, and SplitText instances created when the useGSAP() hook
          executes will be reverted automatically when the component unmounts
          and the hook is torn down.
        </p>
      </div>

      <div className="p-4">
        <h1 className="text-4xl m-8">Setup:</h1>
        <p className="text-lg m-8">GSAP installation and configuration for a simple example.</p>
      </div>
      
        <div className="rounded-md overflow-auto w-[300px] mx-14">
          <SyntaxHighlighter
            wrapLongLines
            language="javascript"
            style={nightOwl}
          >
            npm install @gsap/react
          </SyntaxHighlighter>
        </div>
      <div className="flex flex-col md:flex-row items-center relative w-full md:gap-4 gap-20 p-14">
        <div className="md:w-[50%] h-[400px] overflow-auto rounded-2xl">
          <SyntaxHighlighter
            wrapLongLines
            language="javascript"
            style={nightOwl}
          >
            {codeString}
          </SyntaxHighlighter>
        </div>

        <div ref={container} className="mx-auto">
          <div className="box w-60 h-60 bg-blue-500 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
}
