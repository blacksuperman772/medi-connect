import MarketingLayout from "@/components/marketing/MarketingLayout";
import PageHero from "@/components/marketing/PageHero";

const SECTIONS = [
  { h: "What MediConnect is", p: "MediConnect is a telehealth platform that connects you with verified healthcare providers and licensed pharmacies, and provides an AI health companion (Dio) for guidance and triage. Dio does not provide a medical diagnosis and is not a substitute for professional medical care or emergency services." },
  { h: "Not for emergencies", p: "MediConnect is not an emergency service. If you are experiencing a medical emergency, call your local emergency number or go to the nearest emergency department immediately." },
  { h: "Eligibility", p: "You must be old enough to give valid consent for medical care in your country, or use the platform on behalf of someone in your care. Providers must hold a valid, current professional license." },
  { h: "Provider responsibility", p: "Doctors, nurses and pharmacies are independent licensed professionals responsible for the care and products they provide. MediConnect verifies licenses but does not practise medicine or dispense medication itself." },
  { h: "Payments", p: "Fees for consultations, chats and medication are shown before you commit and charged in your local currency through our payment partner. Refunds follow the policy shown at the point of purchase." },
  { h: "Your data", p: "Your use of MediConnect is also governed by our Privacy Policy, which explains what we collect, how we protect it, and your rights over it." },
  { h: "Acceptable use", p: "Do not misuse the platform, impersonate others, or provide false medical or licensing information. Doing so may result in suspension." },
  { h: "Changes", p: "We may update these terms as the service evolves and as we expand into new countries. Material changes will be communicated in advance." },
];

export default function TermsPage() {
  return (
    <MarketingLayout>
      <PageHero
        eyebrow="Legal"
        title="Terms of service."
        sub="An MVP summary. A full legal agreement is required before production launch in each market."
        image="/images/clinic-interior.webp"
      />

      <section className="mx-auto max-w-[760px] px-6 py-20 sm:py-28">
        <ol className="border-t border-hair">
          {SECTIONS.map((s, i) => (
            <li
              key={s.h}
              className="grid gap-x-10 gap-y-3 border-b border-hair py-9 sm:grid-cols-[minmax(0,180px)_1fr]"
            >
              <h2 className="flex gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink">
                <span className="text-ink-mute">{String(i + 1).padStart(2, "0")}</span>
                {s.h}
              </h2>
              <p className="text-[15px] leading-[1.8] text-ink-soft">{s.p}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-[12.5px] text-ink-mute">
          Powered by KnoxxTech · Knoxx Holdings
        </p>
      </section>
    </MarketingLayout>
  );
}
