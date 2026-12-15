import { cache } from "react";
import { cookies, headers } from "next/headers";
import { createInstance } from "i18next";
import { baseOptions, cookieName, defaultLang, isLang, type Lang } from "./settings";

/** Language chosen by the visitor (cookie), English by default. */
export const getLang = cache(async (): Promise<Lang> => {
  // The middleware sets x-lang from the URL prefix (/fr, /ar) or detection.
  const fromUrl = (await headers()).get("x-lang");
  if (isLang(fromUrl)) return fromUrl;
  const value = (await cookies()).get(cookieName)?.value;
  return isLang(value) ? value : defaultLang;
});

/** Translation function for server components, bound to the visitor's language. */
export const getT = cache(async () => {
  const lang = await getLang();
  const i18n = createInstance();
  await i18n.init({ ...baseOptions, lng: lang });
  return { t: i18n.getFixedT(lang), lang };
});
