import Link from "next/link";
import Image from "next/image";
import {
  Stethoscope,
  HeartPulse,
  Pill,
  ShieldCheck,
  FileText,
  Wallet,
  ArrowRight,
  Check,
} from "lucide-react";
import MarketingLayout from "@/components/marketing/MarketingLayout";

const ROLES = [
  {
    icon: Stethoscope,
    title: "For doctors",
    tone: "bg-blue-50 text-blue-700",
    points: ["Patients arrive with Dio's pre-built case summary", "Set your own availability and consultation fee", "Issue prescriptions that flow straight to pharmacies", "Build a rating patients can trust"],
  },
  {
    icon: HeartPulse,
    title: "For nurses",
    tone: "bg-cyan-50 text-cyan-700",
    points: ["Support patients over chat, on your schedule", "Earn per minute with transparent payouts", "Focus on everyday and maternal care", "Care from wherever you are"],
  },
  {
    icon: Pill,
    title: "For pharmacies",
    tone: "bg-violet-50 text-violet-700",
    points: ["Dio routes real medication demand to your inventory", "Manage stock, orders and delivery in one place", "Reach patients beyond your catchment", "Get paid securely for every order"],
  },
];

const WHY = [
  { icon: ShieldCheck, title: "Verified means trusted", text: "Every provider is checked against national registries. Your license is your credibility, and patients see the verified badge." },
  { icon: FileText, title: "Dio does the groundwork", text: "Case summaries, smart referrals and adherence follow-up are prepared for you, so you focus on care, not admin." },
  { icon: Wallet, title: "Transparent earnings", text: "Set your fees, see your payouts, get paid securely. No hidden cuts, no surprises." },
];

export default function ForProvidersPage() {
  return (
    <MarketingLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold mb-5">
              For providers
            </p>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl leading-[1.05]">
              Reach the patients who need you.
            </h1>
            <p className="mt-5 text-white/80 text-lg leading-relaxed max-w-md">
              Nigeria has fewer than one doctor for every 2,600 people.
              MediConnect extends your reach and lets Dio do the groundwork, so
              every minute you give counts.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="inline-flex items-center gap-2 bg-brand-teal text-white font-semibold rounded-xl px-6 py-3.5 hover:bg-brand-teal2 active:translate-y-px transition-all">
                Apply to join <ArrowRight size={18} />
              </Link>
              <Link href="/how-it-works" className="inline-flex items-center gap-2 border border-white/30 text-white font-semibold rounded-xl px-6 py-3.5 hover:bg-white/10 transition-colors">
                How it works
              </Link>
            </div>
          </div>
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/3] md:aspect-[4/5]">
            <Image src="/images/doctor-consult.webp" alt="A doctor consulting on MediConnect" fill sizes="(max-width:768px) 90vw, 45vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="grid md:grid-cols-3 gap-4">
            {ROLES.map((r) => (
              <div key={r.title} className="rounded-2xl border border-surface-border p-6 flex flex-col">
                <span className={`w-12 h-12 rounded-xl flex items-center justify-center ${r.tone}`}>
                  <r.icon size={24} />
                </span>
                <h2 className="font-display font-bold text-brand-navy text-xl mt-4">{r.title}</h2>
                <ul className="mt-4 space-y-2.5 flex-1">
                  {r.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-text-secondary">
                      <Check size={16} className="text-brand-teal shrink-0 mt-0.5" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why + nurse image */}
      <section className="bg-surface-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20 grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative rounded-[2rem] overflow-hidden shadow-lg aspect-[4/5] max-w-sm mx-auto md:mx-0 order-1 md:order-none">
            <Image src="/images/nurse-portrait.webp" alt="A verified nurse on MediConnect" fill sizes="(max-width:768px) 80vw, 40vw" className="object-cover" />
          </div>
          <div>
            <h2 className="font-display font-bold text-brand-navy text-3xl md:text-4xl leading-tight">
              Why providers choose MediConnect
            </h2>
            <div className="mt-8 space-y-6">
              {WHY.map((w) => (
                <div key={w.title} className="flex gap-4">
                  <span className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm"><w.icon className="text-brand-teal" size={21} /></span>
                  <div>
                    <h3 className="font-semibold text-brand-navy">{w.title}</h3>
                    <p className="text-sm text-text-secondary leading-relaxed mt-0.5">{w.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verification CTA */}
      <section className="bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 md:py-20 text-center">
          <span className="w-14 h-14 rounded-2xl bg-surface-light flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="text-brand-teal" size={26} />
          </span>
          <h2 className="font-display font-bold text-brand-navy text-2xl md:text-3xl">Verification is required</h2>
          <p className="text-text-secondary max-w-xl mx-auto mt-3 mb-7 leading-relaxed">
            To protect patients, you upload your professional license during
            onboarding. You cannot see patients until our team verifies it,
            usually within 24 hours.
          </p>
          <Link href="/register" className="inline-flex items-center gap-2 bg-brand-teal text-white font-semibold rounded-xl px-6 py-3.5 hover:bg-brand-teal2 active:translate-y-px transition-all">
            Start your application <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </MarketingLayout>
  );
}
