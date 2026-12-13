import Image from "next/image";
import Link from "next/link";
import NavButtons from "../utils/NavButtons";
import { FaGithub } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="border-t-2 md:p-10 rounded-2xl border-white text-white relative py-14">
      <div className="container px-4 md:px-0 mx-auto flex flex-col md:justify-between gap-8">
        {/* Navigation Links */}
        <nav className="flex flex-col md:flex-row gap-6">
          {[
            { name: "WEB SITES", href: "/websites" },
            { name: "DESIGNS", href: "/designs" },
            { name: "BRANDING", href: "/branding" },
            { name: "SERVICES", href: "/services" },
            { name: "ABOUT US", href: "/about" },
            { name: "CONTACT", href: "/contact" },
          ].map((link) => (
            <li key={link.name} className="flex items-center gap-2 text-3xl">
              <Link href={link.href} >
                <NavButtons tx={link.name} iconSize="text-xl" />
                {/* Arrow Icon */}
              </Link>
            </li>
          ))}
        </nav>
      </div>

      <div className="w-full border-b container mx-auto my-6"></div>

      <div className="container px-4 md:px-0 mx-auto flex justify-between items-center gap-8">
        {/* Social Links */}
        <ul className="flex items-center gap-4 text-xl ">
          {[
            { label: "Omar on GitHub", href: "https://github.com/RyuzakiiL23" },
            { label: "Hamza on GitHub", href: "https://github.com/hamza-25" },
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
            alt="La Petite Agency logo"
            width={135}
            height={40}
          />
        </Link>
      </div>

      <div className="w-full border-b container mx-auto my-6"></div>

      {/* Bottom Bar */}
      <div className="container px-4 md:px-0 mx-auto mt-6 flex flex-col md:flex-row  justify-between gap-4 pt-4 text-sm">
        <p>© Copyright La petite Agency 2026, part of <span className="font-bold">Matjarify</span> Project.</p>
        <div className="flex items-center gap-4">
          <Link href="/terms-of-use" className="hover:underline">
            Terms of Use
          </Link>
          <Link href="/cookies-policy" className="hover:underline">
            Cookies policy
          </Link>
          <Link href="/privacy-policy" className="hover:underline">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
