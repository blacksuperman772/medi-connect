import MarketingLayout from "@/components/marketing/MarketingLayout";

const SECTIONS = [
  { h: "1. What MediConnect is", p: "MediConnect is a telehealth platform that connects you with verified healthcare providers and licensed pharmacies, and provides an AI health companion (Dio) for guidance and triage. Dio does not provide a medical diagnosis and is not a substitute for professional medical care or emergency services." },
  { h: "2. Not for emergencies", p: "MediConnect is not an emergency service. If you are experiencing a medical emergency, call your local emergency number or go to the nearest emergency department immediately." },
  { h: "3. Eligibility", p: "You must be old enough to give valid consent for medical care in your country, or use the platform on behalf of someone in your care. Providers must hold a valid, current professional license." },
  { h: "4. Provider responsibility", p: "Doctors, nurses and pharmacies are independent licensed professionals responsible for the care and products they provide. MediConnect verifies licenses but does not practise medicine or dispense medication itself." },
  { h: "5. Payments", p: "Fees for consultations, chats and medication are shown before you commit and charged in your local currency through our payment partner. Refunds follow the policy shown at the point of purchase." },
  { h: "6. Your data", p: "Your use of MediConnect is also governed by our Privacy Policy, which explains what we collect, how we protect it, and your rights over it." },
  { h: "7. Acceptable use", p: "Do not misuse the platform, impersonate others, or provide false medical or licensing information. Doing so may result in suspension." },
  { h: "8. Changes", p: "We may update these terms as the service evolves and as we expand into new countries. Material changes will be communicated in advance." },
];

export default function TermsPage() {
  return (
    <MarketingLayout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <h1 className="font-display text-3xl font-bold text-brand-navy mb-2">Terms of Service</h1>
        <p className="text-sm text-text-muted mb-10">MVP summary, a full legal agreement is required before production launch in each market.</p>
        <div className="space-y-6">
          {SECTIONS.map((s) => (
            <div key={s.h}>
              <h2 className="font-bold text-brand-navy mb-1">{s.h}</h2>
              <p className="text-sm text-text-secondary leading-relaxed">{s.p}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mt-10">Powered by KnoxxTech · Knoxx Holdings</p>
      </div>
    </MarketingLayout>
  );
}
