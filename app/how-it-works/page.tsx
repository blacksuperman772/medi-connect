import Link from "next/link";
import Image from "next/image";
import {
  MessageCircleHeart,
  Stethoscope,
  Pill,
  Video,
  Bell,
  Clock,
  ArrowRight,
} from "lucide-react";
import MarketingLayout from "@/components/marketing/MarketingLayout";

const JOURNEY = [
  { icon: MessageCircleHeart, title: "Talk to Dio", text: "Open Dio and describe how you feel. It asks focused questions, watches for warning signs, and finds the safest path, never guessing when it is unsure." },
  { icon: Pill, title: "Self-care or pharmacy", text: "For mild issues, Dio gives home-care advice. For treatable ones, it recommends an over-the-counter medicine and shows verified pharmacies that have it, cheapest first." },
  { icon: Stethoscope, title: "The right doctor", text: "When you need a professional, Dio matches you to the exact specialty and hands the doctor a summary of your case, so the consultation starts where it matters." },
  { icon: Video, title: "Video consultation", text: "Meet your doctor over secure video. They diagnose, advise, and issue a prescription that flows straight to a pharmacy. No paper, no queue." },
  { icon: Bell, title: "Delivery and reminders", text: "Your medication is delivered to your door. Dio sets up dose reminders and checks that you are taking them correctly." },
  { icon: Clock, title: "Follow-up", text: "Dio checks in on your recovery, remembers your history, and is ready the next time. Continuity is the whole point." },
];

export default function HowItWorksPage() {
  return (
    <MarketingLayout>
      {/* Hero */}
      <section className="bg-surface-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="font-display font-extrabold text-brand-navy text-4xl md:text-5xl leading-[1.05]">
              From symptom to recovery.
            </h1>
            <p className="mt-5 text-text-secondary text-lg leading-relaxed max-w-md">
              MediConnect is every service a hospital provides, triage, doctors,
              pharmacy and follow-up, delivered through your phone with Dio
              guiding every step.
            </p>
            <Link href="/register" className="mt-7 inline-flex items-center gap-2 bg-brand-teal text-white font-semibold rounded-xl px-6 py-3.5 hover:bg-brand-teal2 active:translate-y-px transition-all">
              Get started free <ArrowRight size={18} />
            </Link>
          </div>
          <div className="relative rounded-[2rem] overflow-hidden shadow-lg aspect-[4/3]">
            <Image src="/images/hero-patient.webp" alt="A patient using MediConnect" fill sizes="(max-width:768px) 90vw, 45vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="relative pl-9 sm:pl-10">
            <div className="absolute left-[18px] sm:left-[19px] top-3 bottom-3 w-0.5 bg-surface-border" />
            <div className="space-y-9">
              {JOURNEY.map((j, i) => (
                <div key={j.title} className="relative">
                  <span className="absolute -left-9 sm:-left-10 top-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-teal text-white flex items-center justify-center ring-4 ring-white">
                    <j.icon size={16} />
                  </span>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display font-extrabold text-lg text-surface-border">0{i + 1}</span>
                    <h3 className="font-semibold text-brand-navy text-lg">{j.title}</h3>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed mt-1.5">{j.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 bg-brand-navy text-white rounded-2xl p-8 text-center">
            <h2 className="font-display font-bold text-xl md:text-2xl mb-2">Ready to meet Dio?</h2>
            <p className="text-white/80 mb-6">It takes under a minute to start.</p>
            <Link href="/register" className="inline-flex items-center gap-2 bg-brand-teal text-white font-semibold rounded-xl px-6 py-3.5 hover:bg-brand-teal2">
              Get started free <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
