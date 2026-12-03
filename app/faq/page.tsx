"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import MarketingLayout from "@/components/marketing/MarketingLayout";
import PageHero from "@/components/marketing/PageHero";
import Image from "next/image";
import { Reveal, FadeInOut, EXPO } from "@/components/motion";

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

function Item({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={index * 0.05} y={22}>
      <div className="border-b border-hair">
        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="flex w-full items-start justify-between gap-6 py-6 text-left"
        >
          <span className="text-[17px] font-bold leading-snug text-ink">{q}</span>
          <span
            className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-hair text-ink-mute transition-all duration-500 ease-expo ${
              open ? "rotate-45 border-green bg-green text-white" : ""
            }`}
          >
            <Plus size={15} />
          </span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: EXPO }}
              className="overflow-hidden"
            >
              <p className="max-w-[62ch] pb-7 text-[15.5px] leading-relaxed text-ink-soft">{a}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export default function FaqPage() {
  return (
    <MarketingLayout>
      <PageHero
        eyebrow="FAQ"
        title="Questions, answered."
        sub="Everything you might want to know before you start."
        image="/images/faq-hero.webp"
      />

      <section className="bg-white">
        <div className="mx-auto max-w-[820px] px-6 py-[clamp(4rem,11vh,7.5rem)]">
          {FAQS.map((f, i) => (
            <Item key={f.q} q={f.q} a={f.a} index={i} />
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden">
        <Image src="/images/clinic-interior.webp" alt="" fill sizes="100vw" className="-z-10 object-cover object-center" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-ink/68" />
        <div className="mx-auto max-w-[1180px] px-6 py-[clamp(4rem,11vh,7rem)] text-center">
          <FadeInOut lift={26}>
            <h2
              className="mx-auto max-w-[16ch] font-extrabold leading-tight tracking-tightest text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
            >
              Still have a question?
            </h2>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 bg-white px-8 py-3.5 text-[15px] font-semibold text-ink transition-colors duration-500 ease-expo hover:bg-green"
            >
              Contact us <ArrowRight size={17} />
            </Link>
          </FadeInOut>
        </div>
      </section>
    </MarketingLayout>
  );
}
