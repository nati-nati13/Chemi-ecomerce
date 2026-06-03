import { LegalPage } from "@/components/legal-page";

export const metadata = { title: "Returns" };

export default function ReturnsPage() {
  return (
    <LegalPage
      eyebrow="Peace of mind"
      title="Returns"
      sections={[
        { heading: "30-day returns", body: "If a piece isn't right, return it within 30 days of delivery for a full refund. Items must be unworn, with tags and original packaging intact." },
        { heading: "How to return", body: "Begin a return from your account orders page. We'll arrange a complimentary courier collection at a time that suits you." },
        { heading: "Refunds", body: "Refunds are issued to your original payment method within 5 business days of receipt. VAT and duties are refunded in full where applicable." },
        { heading: "Exchanges", body: "Prefer a different size or colour? Start an exchange and we'll reserve your replacement while your return is in transit." },
      ]}
    />
  );
}
