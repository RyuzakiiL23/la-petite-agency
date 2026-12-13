"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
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

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="absolute top-0 left-0 w-full z-50">
      <div className="flex items-center justify-between w-full md:p-10 p-4">
        <Link href="/">
          <Image
            src="/images/LogoDark.png"
            alt="Logo"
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
            >
              <FaBars />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle></SheetTitle>
              <SheetDescription></SheetDescription>
            </SheetHeader>
            <div className="h-full w-full flex flex-col justify-center text-4xl text-[#332E4D] space-y-5 pl-14">
              <SheetClose asChild>
                <Link href="/websites">
                  <NavButtons tx="WEB SITES" iconSize="text-2xl" />
                </Link>
              </SheetClose>
              <div className="w-4/5 border-t border-[#332E4D]/30" />
              <SheetClose asChild>
                <Link href="/designs">
                  <NavButtons tx="DESIGNS" iconSize="text-2xl" />
                </Link>
              </SheetClose>
              <div className="w-4/5 border-t border-[#332E4D]/30" />
              <SheetClose asChild>
                <Link href="/branding">
                  <NavButtons tx="BRANDING" iconSize="text-2xl" />
                </Link>
              </SheetClose>
              <div className="w-4/5 border-t border-[#332E4D]/30" />
              <SheetClose asChild>
                <Link href="/services">
                  <NavButtons tx="SERVICES" iconSize="text-2xl" />
                </Link>
              </SheetClose>
              <div className="w-4/5 border-t border-[#332E4D]/30" />
              <SheetClose asChild>
                <Link href="/about">
                  <NavButtons tx="ABOUT US" iconSize="text-2xl" />
                </Link>
              </SheetClose>
              <div className="w-4/5 border-t border-[#332E4D]/30" />
              <SheetClose asChild>
                <Link href="/contact">
                  <NavButtons tx="CONTACT" iconSize="text-2xl" />
                </Link>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
