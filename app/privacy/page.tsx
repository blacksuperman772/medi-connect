import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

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
    p: "MediConnect complies with the data-protection law of each country it operates in, Nigeria's NDPR today, and GDPR/HIPAA-equivalent standards as we expand. Your emergency number and licensing checks are localised to your country.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <header className="max-w-2xl mx-auto px-4 h-14 flex items-center gap-3">
        <Link href="/register" className="p-2 -ml-2 rounded-lg hover:bg-surface-light text-text-secondary">
          <ArrowLeft size={20} />
        </Link>
        <span className="flex items-center gap-2 font-bold text-brand-navy">
          <ShieldCheck size={18} className="text-brand-teal" /> Privacy &amp; Data
        </span>
      </header>
      <main className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="font-display text-2xl font-bold text-brand-navy mb-2">
          Your privacy, in plain language
        </h1>
        <p className="text-sm text-text-secondary mb-8">
          Health is personal. Here is exactly what MediConnect does with your
          information, no fine print.
        </p>
        <div className="space-y-6">
          {SECTIONS.map((s) => (
            <div key={s.h}>
              <h2 className="font-bold text-brand-navy mb-1">{s.h}</h2>
              <p className="text-sm text-text-secondary leading-relaxed">{s.p}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mt-10">
          Powered by KnoxxTech · This is an MVP privacy summary; a full legal
          policy is required before production launch in each market.
        </p>
      </main>
    </div>
  );
}
