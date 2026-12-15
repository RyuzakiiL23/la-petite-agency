"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useTranslation } from "react-i18next";
import { defaultLang, isLang } from "@/lib/i18n/settings";

/** next/link that keeps the visitor's language prefix (/fr, /ar) on internal links. */
export default function Link({ href, ...props }: ComponentProps<typeof NextLink>) {
  const { i18n } = useTranslation();
  const lang = i18n.language;
  if (typeof href === "string" && href.startsWith("/") && isLang(lang) && lang !== defaultLang) {
    href = href === "/" ? `/${lang}` : `/${lang}${href}`;
  }
  return <NextLink href={href} {...props} />;
}
