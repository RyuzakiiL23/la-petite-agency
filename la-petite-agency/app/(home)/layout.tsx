import Nav from "@/components/FootersNav/Nav";
import Footer from "@/components/FootersNav/Footer";

export default function HomeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Nav />
      {children}
      <Footer />
    </>
  );
}
