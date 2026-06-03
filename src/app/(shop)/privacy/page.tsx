import { LegalPage } from "@/components/legal-page";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Your data"
      title="Privacy"
      sections={[
        { heading: "What we collect", body: "Account details, order history, and the style preferences you choose to share. These power your personalised recommendations and AI styling." },
        { heading: "How the AI uses your data", body: "Your style profile and browsing inform the stylist's suggestions. We never sell your data, and you can clear your style profile at any time from your account." },
        { heading: "Security", body: "Payments are processed by Stripe; we never store full card details. All data is encrypted in transit and at rest." },
        { heading: "Your rights", body: "Access, export, or delete your data whenever you wish. Contact privacy@atelier.example to make a request." },
      ]}
    />
  );
}
