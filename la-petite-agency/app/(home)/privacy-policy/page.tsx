import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      sections={[
        { heading: "What we collect", body: "If you contact us we receive the details you send, such as your name, email address and message. We do not sell personal data." },
        { heading: "How we use it", body: "We use your details only to reply to your enquiry and to manage the resulting project." },
        { heading: "Your rights", body: "You can ask us to access, correct or delete the personal data we hold about you at any time via the contact page." },
      ]}
    />
  );
}
