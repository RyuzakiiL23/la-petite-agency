'use client';
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FaBars } from "react-icons/fa6";
import NavButtons from "@/components/utils/NavButtons";
import { usePathname } from "next/navigation";
type gsapPages =  {
    slug: string;
    href: string;
    title: string;
}[];

export default function Nav({ pages }: { pages: gsapPages }) {
  const path = usePathname().split("/")[2];

  return (
    <div className="flex justify-between w-full bg-amber-50 shadow-lg p-4 px-10">
      {/* <Image src="/images/LogoDark.png" alt="Logo" width={140} height={140} /> */}
      <span className="text-4xl text-[#FF4E4A] font-bold ">{path}</span>
      <Sheet>
        <SheetTrigger asChild>
          <Button
            className="h-14 w-14 hover:text-amber-50 text-[#0b0913] text-3xl cursor-pointer"
            variant="menu2"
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
            {pages.map((page: gsapPages[0], index: number) => (
              <Link key={index} href={page.href}>
                <NavButtons tx={page.title} iconSize="text-2xl" />
                <div className="w-4/5 border-t border-[#332E4D]/30" />
              </Link>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
