"use client";

import { useEffect, useMemo, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { createInstance } from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";
import { baseOptions, defaultLang, dirOf, isLang, type Lang } from "./settings";

/**
 * The URL is the source of truth for the language (/fr, /ar, no prefix = English),
 * so client components switch instantly on navigation, without a reload. The
 * root layout is not re-rendered on client navigation, so <html lang/dir> is
 * kept in sync here.
 */
export function I18nProvider({
  lang: serverLang,
  children,
}: {
  lang: Lang;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const first = pathname?.split("/")[1];
  const lang: Lang = pathname
    ? isLang(first) && first !== defaultLang
      ? first
      : defaultLang
    : serverLang;

  const i18n = useMemo(() => {
    const instance = createInstance();
    instance.use(initReactI18next).init({
      ...baseOptions,
      lng: lang,
      react: { useSuspense: false },
    });
    return instance;
  }, [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dirOf(lang);
  }, [lang]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
