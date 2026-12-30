"use client";

import Image from "next/image";
import Link from "@/components/LocaleLink";
import NavButtons from "../utils/NavButtons";
import { FaGithub } from "react-icons/fa6";
import LanguageSwitcher from "../LanguageSwitcher";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  const [copyBefore, copyAfter] = t("footer.copyright", { brand: "\u0000" }).split("\u0000");
  return (
    <footer className="border-t-2 md:p-10 rounded-2xl border-white text-white relative py-14">
      <div className="container px-4 md:px-0 mx-auto flex flex-col md:justify-between gap-8">
        {/* Navigation Links */}
        <nav className="flex flex-col md:flex-row gap-6">
          {[
            { name: t("nav.websites"), href: "/websites" },
            { name: t("nav.designs"), href: "/designs" },
            { name: t("nav.branding"), href: "/branding" },
            { name: t("nav.services"), href: "/services" },
            { name: t("nav.about"), href: "/about" },
            { name: t("nav.contact"), href: "/contact" },
          ].map((link) => (
            <li key={link.name} className="flex items-center gap-2 text-3xl">
              <Link href={link.href} >
                <NavButtons tx={link.name} iconSize="text-xl" />
                {/* Arrow Icon */}
              </Link>
            </li>
          ))}
        </nav>
        <LanguageSwitcher className="self-start" />
      </div>

      <div className="w-full border-b container mx-auto my-6"></div>

      <div className="container px-4 md:px-0 mx-auto flex justify-between items-center gap-8">
        {/* Social Links */}
        <ul className="flex items-center gap-4 text-xl ">
          {[
            { label: t("footer.githubOmar"), href: "https://github.com/RyuzakiiL23" },
            { label: t("footer.githubHamza"), href: "https://github.com/hamza-25" },
          ].map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="hover:text-primary transition-colors"
              >
                <FaGithub />
              </Link>
            </li>
          ))}
        </ul>
        {/* Logo */}
        <Link href="/">
          <Image
            src="/images/LogoDark.png"
            alt={t("nav.logoAlt")}
            width={135}
            height={40}
          />
        </Link>
      </div>

      <div className="w-full border-b container mx-auto my-6"></div>

      {/* Bottom Bar */}
      <div className="container px-4 md:px-0 mx-auto mt-6 flex flex-col md:flex-row  justify-between gap-4 pt-4 text-sm">
        <p>
          {copyBefore}
          <span className="font-bold">Matjarify</span>
          {copyAfter}
        </p>
        <div className="flex items-center gap-4">
          <Link href="/terms-of-use" className="hover:underline">
            {t("footer.terms")}
          </Link>
          <Link href="/cookies-policy" className="hover:underline">
            {t("footer.cookies")}
          </Link>
          <Link href="/privacy-policy" className="hover:underline">
            {t("footer.privacy")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
