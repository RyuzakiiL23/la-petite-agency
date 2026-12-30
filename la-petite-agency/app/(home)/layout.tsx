import Nav from "@/components/FootersNav/Nav";
import Footer from "@/components/FootersNav/Footer";

export default function HomeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {/* Scrolls in place of the page on touch screens, see globals.css */}
      <div id="app-scroll">
        {/* Auto height, so h-full inside does not mean one screen tall */}
        <div className="relative">
          <Nav />
          {children}
          <Footer />
        </div>
      </div>
    </>
  );
}
