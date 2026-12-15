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

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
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
    startTransition(() => router.push(target + window.location.search));
  }

  return (
    <div
      role="group"
      aria-label={t("lang.label")}
      dir="ltr"
      className={`flex items-center gap-1 rounded-full border border-white/30 bg-[#0b0913]/70 p-1 backdrop-blur text-xs md:text-sm text-white ${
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
          className={`cursor-pointer rounded-full px-2 py-1.5 md:px-3 transition-colors ${
            i18n.language === l
              ? "bg-primary text-black font-semibold"
              : "hover:bg-white/10"
          }`}
        >
          {l === "ar" ? languageNames[l] : l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
