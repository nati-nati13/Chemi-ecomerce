import { LegalPage } from "@/components/legal-page";

export const metadata = { title: "Shipping" };

export default function ShippingPage() {
  return (
    <LegalPage
      eyebrow="Delivery"
      title="Shipping"
      sections={[
        { heading: "Complimentary worldwide shipping", body: "Every order ships free via insured express courier. Orders placed before 2pm dispatch the same business day." },
        { heading: "Delivery times", body: "United Kingdom 1–2 days · Europe 2–4 days · United States 3–5 days · Rest of world 4–7 days. You'll receive tracking the moment your order leaves our atelier." },
        { heading: "Duties & VAT", body: "Pricing adjusts to your region. EU orders include VAT at checkout; all other duties, where applicable, are calculated transparently before you pay." },
        { heading: "Packaging", body: "Each piece arrives wrapped in tissue within a signature ATELIER box — considered enough to keep." },
      ]}
    />
  );
}
