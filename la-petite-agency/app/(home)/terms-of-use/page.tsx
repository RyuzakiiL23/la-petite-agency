import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms of Use" };

export default function Page() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="December 2026"
      sections={[
        { heading: "Using this site", body: "By browsing this website you agree to these terms. The content is provided for information about La Petite Agency and its work." },
        { heading: "Intellectual property", body: "Portfolio work, images and text are owned by La Petite Agency or its clients and may not be copied or reused without written permission." },
        { heading: "Liability", body: "We aim to keep the site accurate and available but provide it as is, without warranties of any kind." },
        { heading: "Contact", body: "Questions about these terms can be sent through the contact page." },
      ]}
    />
  );
}
