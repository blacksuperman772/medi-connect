"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import MarketingLayout from "@/components/marketing/MarketingLayout";

const FAQS = [
  { q: "Is Dio a doctor?", a: "No. Dio is an AI health companion that guides and triages you, it never diagnoses definitively. When anything looks serious, Dio escalates you to a verified human doctor or, for emergencies, straight to emergency services. It's guidance, not a substitute for professional care." },
  { q: "How do I know the doctors and pharmacies are real?", a: "Every provider uploads their professional license during onboarding and is verified against national registries before they can see a single patient. Verified providers carry a badge, and unverified ones are invisible to patients." },
  { q: "How do I know the medication is genuine?", a: "MediConnect only sources from licensed, verified pharmacies. That's a deliberate answer to the counterfeit-drug problem, you're never buying from an unknown open-market seller." },
  { q: "What does it cost?", a: "Creating an account and talking to Dio is free. You only pay for what you use, a doctor's consultation fee, a nurse chat, or the medication you order, shown upfront in your local currency before you commit." },
  { q: "What happens in an emergency?", a: "If Dio detects a red flag, chest pain, difficulty breathing, and similar, it stops triaging and routes you immediately to your local emergency number, with an option to share your location. Always call your local emergency number directly in a life-threatening situation." },
  { q: "Is my health data private?", a: "Yes. Your data is encrypted, never sold, and only shared with a provider when needed for your care. You can export or delete it at any time from Settings, and you consent explicitly before anything is processed." },
  { q: "Do I need a prescription for every medicine?", a: "No, over-the-counter medicines you can order directly. Prescription-only medicines are blocked until a doctor issues you a valid prescription, which then unlocks the purchase. This keeps you safe and legal." },
  { q: "Which countries is MediConnect in?", a: "We're launching in Nigeria, and the platform is built to expand across Africa, each country's currency, emergency number, licensing bodies and languages are configurable." },
];

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-surface-border">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between gap-4 py-5 text-left">
        <span className="font-semibold text-brand-navy">{q}</span>
        <ChevronDown size={20} className={`text-text-muted shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="text-sm text-text-secondary leading-relaxed pb-5 -mt-1">{a}</p>}
    </div>
  );
}

export default function FaqPage() {
  return (
    <MarketingLayout>
      <section className="bg-surface-light py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-brand-navy mb-3">Questions, answered</h1>
          <p className="text-text-secondary text-lg">Everything you might want to know before you start.</p>
        </div>
      </section>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        {FAQS.map((f) => <Item key={f.q} {...f} />)}
        <div className="mt-10 text-center">
          <p className="text-text-secondary mb-4">Still have a question?</p>
          <Link href="/contact" className="inline-flex items-center gap-2 text-brand-teal font-semibold hover:gap-3 transition-all">
            Contact us <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </MarketingLayout>
  );
}
