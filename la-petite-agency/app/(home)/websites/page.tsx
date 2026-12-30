import HeroFilm from "@/components/Works/HeroFilm";
import WorkGrid from "@/components/Works/WorkGrid";
// import Image from "next/image";
import React from "react";

export default function page() {
  return (
    <div>
      {/* hero */}
      <HeroFilm src="/videos/equibest-film-web.mp4" />

      {/* Previous text hero, kept for later (restore the Image import too) */}
      {
      // <div dir="ltr" className="h-full w-full mb-20 flex justify-center sticky top-24 md:top-10">
      //   <div className="flex flex-col items-center mx-auto text-7xl md:text-9xl font-bold">
      //     <div className=" text-white">WEBSITES</div>
      //     <div className=" text-white">THAT</div>
      //     <div className="relative md:w-[490px] w-[180px] md:h-32 h-24 mb-10">
      //       <Image
      //         src="/images/hits.png"
      //         alt="Logo"
      //         fill
      //         style={{ objectFit: "contain" }}
      //       />
      //     </div>
      //     {/* <div className=" text-primary">Creative</div> */}
      //   </div>
      // </div>
      }

      {/* Body */}

      <div className="h-full w-full bg-[#0b0913] relative">
        <WorkGrid category="websites" />
      </div>
    </div>
  );
}
