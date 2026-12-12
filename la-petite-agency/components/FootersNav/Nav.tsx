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
  return (
    <div className="absolute t-10 w-full z-50">
      <div className="flex justify-between w-full md:p-10 p-4">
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
              className="h-14 w-14 hover:text-black text-3xl cursor-pointer"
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
