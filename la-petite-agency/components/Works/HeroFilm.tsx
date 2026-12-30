"use client";

import { useState } from "react";
import { FaVolumeHigh, FaVolumeXmark } from "react-icons/fa6";
import { useTranslation } from "react-i18next";

export default function HeroFilm({ src }: { src: string }) {
  const { t } = useTranslation();
  const [muted, setMuted] = useState(true);

  return (
    <div dir="ltr" className="sticky top-0 w-full">
      <video
        src={src}
        autoPlay
        muted={muted}
        loop
        playsInline
        disablePictureInPicture
        className="block w-full aspect-video max-h-svh object-cover"
      />
      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        aria-label={t(muted ? "film.soundOn" : "film.soundOff")}
        className="absolute bottom-4 right-4 md:bottom-8 md:right-10 grid h-12 w-12 place-items-center rounded-full bg-[#0b0913]/70 text-xl text-white backdrop-blur cursor-pointer hover:bg-primary hover:text-black transition-colors"
      >
        {muted ? <FaVolumeXmark /> : <FaVolumeHigh />}
      </button>
    </div>
  );
}
