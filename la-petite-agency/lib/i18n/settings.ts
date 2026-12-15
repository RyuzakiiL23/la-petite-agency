import en from "./locales/en.json";
import fr from "./locales/fr.json";
import ar from "./locales/ar.json";

export const languages = ["en", "fr", "ar"] as const;
export type Lang = (typeof languages)[number];

export const defaultLang: Lang = "en";
export const cookieName = "lang";

export const languageNames: Record<Lang, string> = {
  en: "English",
  fr: "Français",
  ar: "العربية",
};

export const isLang = (v: unknown): v is Lang =>
  typeof v === "string" && (languages as readonly string[]).includes(v);

export const dirOf = (lang: Lang): "ltr" | "rtl" =>
  lang === "ar" ? "rtl" : "ltr";

export const resources = {
  en: { translation: en },
  fr: { translation: fr },
  ar: { translation: ar },
};

export const baseOptions = {
  resources,
  fallbackLng: defaultLang,
  supportedLngs: languages as unknown as string[],
  interpolation: { escapeValue: false },
  initAsync: false,
  returnNull: false,
} as const;
