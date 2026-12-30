"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { useTranslation } from "react-i18next";
import {
  cookieName,
  defaultLang,
  isLang,
  languageNames,
  languages,
  type Lang,
} from "@/lib/i18n/settings";

// Colours follow the surface: white outline on the dark pages, navy on the coral menu.
const tones = {
  dark: {
    group: "border-white text-white",
    active: "bg-primary text-black",
    idle: "hover:bg-white hover:text-[#0b0913]",
  },
  coral: {
    group: "border-[#332E4D] text-[#332E4D]",
    active: "bg-[#332E4D] text-white",
    idle: "hover:bg-white",
  },
};

export default function LanguageSwitcher({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: keyof typeof tones;
}) {
  const { i18n, t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();

  function change(lang: Lang) {
    if (lang === i18n.language) return;
    document.cookie = `${cookieName}=${lang}; path=/; max-age=31536000; samesite=lax`;
    // Swap the /fr or /ar prefix in the URL (English has none).
    const parts = pathname.split("/");
    if (isLang(parts[1])) parts.splice(1, 1);
    const rest = parts.join("/") || "/";
    const target =
      lang === defaultLang ? rest : `/${lang}${rest === "/" ? "" : rest}`;
    startTransition(() => router.push(target + window.location.search, { scroll: false }));
  }

  return (
    <div
      role="group"
      aria-label={t("lang.label")}
      dir="ltr"
      className={`inline-flex h-14 items-center md:gap-1 rounded-full border px-1 text-sm font-semibold transition-opacity ${tones[tone].group} ${
        pending ? "opacity-60" : ""
      } ${className}`}
    >
      {languages.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => change(l)}
          aria-pressed={i18n.language === l}
          aria-label={languageNames[l]}
          title={languageNames[l]}
          className={`grid h-8 w-8 md:h-12 md:w-12 cursor-pointer place-items-center rounded-full transition-colors duration-300 ${
            i18n.language === l ? tones[tone].active : tones[tone].idle
          }`}
        >
          {l === "ar" ? <span className="text-xl leading-none">ع</span> : l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
