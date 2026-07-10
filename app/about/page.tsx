import Link from "next/link";
import Image from "next/image";
import { Globe, Heart, ShieldCheck, ArrowRight } from "lucide-react";
import MarketingLayout from "@/components/marketing/MarketingLayout";

const VALUES = [
  { icon: Heart, title: "Patients first", text: "Every decision starts with the person on the other end of the phone, often paying out of pocket, often far from care." },
  { icon: ShieldCheck, title: "Trust is earned", text: "Verified providers, genuine medicine, encrypted data. We refuse to cut corners on safety." },
  { icon: Globe, title: "Built for reach", text: "Designed for real conditions, patchy data, many languages and local currencies, and for every market we grow into." },
];

export default function AboutPage() {
  return (
    <MarketingLayout>
      {/* Hero */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20 grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <h1 className="font-display font-extrabold text-brand-navy text-4xl md:text-5xl leading-[1.05]">
              A hospital on wheels, for everyone.
            </h1>
            <p className="mt-5 text-text-secondary text-lg leading-relaxed">
              MediConnect began with a simple, stubborn belief: that where you
              live and what you earn should not decide whether you get good care.
            </p>
          </div>
          <div className="relative rounded-[2rem] overflow-hidden shadow-lg aspect-[4/3]">
            <Image src="/images/pharmacy-delivery.webp" alt="Medicine delivered to a patient" fill sizes="(max-width:768px) 90vw, 45vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-surface-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 md:py-20 space-y-5 text-text-secondary leading-relaxed">
          <p>
            Across much of Africa, seeing a doctor can mean a long journey, a full
            day&apos;s wage, and no guarantee the medicine at the end is even real.
            Doctors are leaving faster than they can be replaced. Most people pay
            for care from their own pocket, with no insurance to soften the blow.
          </p>
          <p>
            MediConnect answers that with a single companion, <strong className="text-brand-navy">Dio</strong>,
            that carries your health story from the first symptom to full recovery.
            It triages safely, connects you to verified doctors, sources genuine
            medication from licensed pharmacies, and never forgets to follow up.
          </p>
          <p>
            We started in Nigeria because the need is sharpest there. We are built
            to travel. Every currency, emergency number, licensing body and
            language is configurable, so the same care can reach the next country
            without starting over.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="grid md:grid-cols-3 gap-4">
            {VALUES.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl border border-surface-border p-6">
                <div className="w-11 h-11 rounded-xl bg-surface-light flex items-center justify-center mb-3"><v.icon className="text-brand-teal" size={22} /></div>
                <h3 className="font-semibold text-brand-navy mb-1">{v.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-sm text-text-muted mb-4">A product of Knoxx Holdings, KnoxxTech Division</p>
            <Link href="/register" className="inline-flex items-center gap-2 text-brand-teal font-semibold hover:gap-3 transition-all">
              Join MediConnect <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
