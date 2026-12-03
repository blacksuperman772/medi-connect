import MarketingLayout from "@/components/marketing/MarketingLayout";
import PageHero from "@/components/marketing/PageHero";

const SECTIONS = [
  {
    h: "What we collect",
    p: "Your name and contact details, the health information you share with Dio, your consultations, prescriptions, orders, and medication reminders. Providers only ever see the data needed to care for you.",
  },
  {
    h: "How we protect it",
    p: "Health data is sensitive. It is encrypted in transit and at rest, access is restricted by role, and every provider is bound by confidentiality. We never sell your data or use it for advertising.",
  },
  {
    h: "Why we process it",
    p: "Solely to provide your care: triage with Dio, match you to the right doctor, source medication from verified pharmacies, and follow up on your recovery.",
  },
  {
    h: "Your rights",
    p: "You can access, export, correct, or permanently delete your health data at any time from Settings. You can withdraw consent, though some services can't run without the data they need.",
  },
  {
    h: "Data retention",
    p: "We keep medical records only as long as required to provide care and to meet the legal record-keeping rules of your country, then securely delete them.",
  },
  {
    h: "Where this applies",
    p: "MediConnect complies with the data-protection law of each country it operates in — Nigeria's NDPR today, and GDPR/HIPAA-equivalent standards as we expand. Your emergency number and licensing checks are localised to your country.",
  },
];

export default function PrivacyPage() {
  return (
    <MarketingLayout>
      <PageHero
        eyebrow="Privacy"
        title="Your privacy, in plain language."
        sub="Health is personal. Here is exactly what MediConnect does with your information — no fine print."
        image="/images/quote-care.webp"
      />

      <section className="mx-auto max-w-[760px] px-6 py-20 sm:py-28">
        <div className="border-t border-hair">
          {SECTIONS.map((s) => (
            <div
              key={s.h}
              className="grid gap-x-10 gap-y-3 border-b border-hair py-9 sm:grid-cols-[minmax(0,180px)_1fr]"
            >
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink">
                {s.h}
              </h2>
              <p className="text-[15px] leading-[1.8] text-ink-soft">{s.p}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-[12.5px] leading-[1.7] text-ink-mute">
          Powered by KnoxxTech · This is an MVP privacy summary; a full legal
          policy is required before production launch in each market.
        </p>
      </section>
    </MarketingLayout>
  );
}
