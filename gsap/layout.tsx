// app/layout.tsx
import { getGsapPages } from "./_components/getGsapPages";
import Nav from "./_components/Nav";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

type gsapPages = {
  slug: string;
  href: string;
  title: string;
}[];

const pages: gsapPages = getGsapPages();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-amber-50 relative`}
      >
        <div className="sticky top-0 z-50">
          <Nav pages={pages} />
        </div>
        {children}
      </body>
    </html>
  );
}
