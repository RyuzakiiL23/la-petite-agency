"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "@/components/LocaleLink";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FaBars } from "react-icons/fa6";
import NavButtons from "../utils/NavButtons";
import LanguageSwitcher from "../LanguageSwitcher";
import { useTranslation } from "react-i18next";

export default function Nav() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Desktop scrolls the window, touch screens scroll #app-scroll.
    const scroller = document.getElementById("app-scroll");
    const onScroll = () =>
      setScrolled(window.scrollY + (scroller?.scrollTop ?? 0) > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    scroller?.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      scroller?.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="absolute top-0 left-0 w-full z-50">
      <div dir="ltr" className="flex items-center justify-between w-full md:p-10 p-4">
        <Link href="/">
          <Image
            src="/images/LogoDark.png"
            alt={t("nav.logoAlt")}
            width={140}
            height={140}
          />
        </Link>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              className={`fixed top-4 right-4 md:top-10 md:right-10 z-50 h-14 w-14 text-3xl cursor-pointer transition-colors duration-300 ${
                scrolled
                  ? "bg-primary border-white text-white shadow-lg shadow-black/30 hover:bg-[#0b0913] hover:border-white hover:text-white"
                  : "hover:text-black"
              }`}
              variant="menu"
              aria-label={t("nav.openMenu")}
            >
              <FaBars />
            </Button>
          </SheetTrigger>
          {/* Focus the panel, not the first button (a language), when it opens. */}
          <SheetContent
            className="outline-none"
            onOpenAutoFocus={(e) => {
              e.preventDefault();
              (e.currentTarget as HTMLElement).focus();
            }}
          >
            <SheetHeader>
              <SheetTitle></SheetTitle>
              <SheetDescription></SheetDescription>
            </SheetHeader>
            <div className="h-full w-full flex flex-col justify-center text-4xl text-[#332E4D] space-y-5 ps-14">
              <SheetClose asChild>
                <Link href="/websites">
                  <NavButtons tx={t("nav.websites")} iconSize="text-2xl" />
                </Link>
              </SheetClose>
              <div className="w-4/5 border-t border-[#332E4D]/30" />
              <SheetClose asChild>
                <Link href="/designs">
                  <NavButtons tx={t("nav.designs")} iconSize="text-2xl" />
                </Link>
              </SheetClose>
              <div className="w-4/5 border-t border-[#332E4D]/30" />
              <SheetClose asChild>
                <Link href="/branding">
                  <NavButtons tx={t("nav.branding")} iconSize="text-2xl" />
                </Link>
              </SheetClose>
              <div className="w-4/5 border-t border-[#332E4D]/30" />
              <SheetClose asChild>
                <Link href="/services">
                  <NavButtons tx={t("nav.services")} iconSize="text-2xl" />
                </Link>
              </SheetClose>
              <div className="w-4/5 border-t border-[#332E4D]/30" />
              <SheetClose asChild>
                <Link href="/hosting">
                  <NavButtons tx={t("nav.hosting")} iconSize="text-2xl" />
                </Link>
              </SheetClose>
              <div className="w-4/5 border-t border-[#332E4D]/30" />
              <SheetClose asChild>
                <Link href="/about">
                  <NavButtons tx={t("nav.about")} iconSize="text-2xl" />
                </Link>
              </SheetClose>
              <div className="w-4/5 border-t border-[#332E4D]/30" />
              <SheetClose asChild>
                <Link href="/contact">
                  <NavButtons tx={t("nav.contact")} iconSize="text-2xl" />
                </Link>
              </SheetClose>
              <div className="w-4/5 border-t border-[#332E4D]/30" />
              <LanguageSwitcher tone="coral" className="self-start" />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
