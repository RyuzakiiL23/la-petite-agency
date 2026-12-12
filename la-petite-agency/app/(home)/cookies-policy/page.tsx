import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Cookies Policy" };

export default function Page() {
  return (
    <LegalPage
      title="Cookies Policy"
      updated="December 2026"
      sections={[
        { heading: "What are cookies", body: "Cookies are small files stored in your browser by websites you visit." },
        { heading: "How we use them", body: "This site currently sets no tracking or advertising cookies. If analytics are added later this page will be updated and consent requested." },
        { heading: "Managing cookies", body: "You can block or delete cookies in your browser settings at any time." },
      ]}
    />
  );
}
