"use client";

import Link from "next/link";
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
import PageHero from "@/components/marketing/PageHero";
import { DotField } from "@/components/brand/Visuals";
import { Photo } from "@/components/marketing/Photo";
import { Reveal, FadeInOut, Parallax } from "@/components/motion";

const ROLES = [
  {
    icon: Stethoscope,
    title: "For doctors",
    points: [
      "Patients arrive with Dio's case summary already written",
      "Set your own availability and consultation fee",
      "Issue prescriptions that flow straight to pharmacies",
      "Build a rating patients can trust",
    ],
  },
  {
    icon: HeartPulse,
    title: "For nurses",
    points: [
      "Support patients over chat, on your schedule",
      "Earn per minute with transparent payouts",
      "Focus on everyday and maternal care",
      "Care from wherever you are",
    ],
  },
  {
    icon: Pill,
    title: "For pharmacies",
    points: [
      "Dio routes real medication demand to your inventory",
      "Manage stock, orders and delivery in one place",
      "Reach patients beyond your catchment",
      "Get paid securely for every order",
    ],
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
      <PageHero
        eyebrow="For providers"
        title="Reach the patients who need you."
        sub="Nigeria has fewer than one doctor for every 2,600 people. MediConnect extends your reach and lets Dio do the groundwork, so every minute you give counts."
        image="/images/providers-hero.webp"
      >
        <Link
          href="/register"
          className="inline-flex h-12 items-center bg-green px-7 text-[15px] font-semibold text-ink transition-colors duration-500 ease-expo hover:bg-white"
        >
          Apply to join
        </Link>
        <Link
          href="/how-it-works"
          className="group inline-flex items-center gap-2 text-[15px] font-medium text-white/75 transition-colors hover:text-white"
        >
          How it works
          <ArrowRight size={16} className="transition-transform duration-500 ease-expo group-hover:translate-x-1" />
        </Link>
      </PageHero>

      {/* roles, fading up in sequence */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1180px] px-6 py-[clamp(4.5rem,11vh,8rem)]">
          <div className="grid gap-5 lg:grid-cols-3">
            {ROLES.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.1} y={36}>
                <div className="flex h-full flex-col rounded-[24px] border border-hair bg-white p-8 transition-all duration-500 ease-expo hover:-translate-y-1 hover:border-green/40 hover:shadow-[0_28px_70px_-48px_rgba(0,200,150,0.6)]">
                  <span className="flex h-12 w-12 items-center justify-center bg-mint text-green-dark">
                    <r.icon size={22} strokeWidth={1.8} />
                  </span>
                  <h2 className="mt-5 text-[1.35rem] font-extrabold tracking-tightest text-ink">
                    {r.title}
                  </h2>
                  <ul className="mt-5 flex-1 space-y-3">
                    {r.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink-soft">
                        <Check size={16} className="mt-1 shrink-0 text-green-deep" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* why, with a visual */}
      <section className="relative overflow-hidden bg-canvas">
        <DotField opacity={0.07} />
        <div className="relative mx-auto grid max-w-[1180px] items-center gap-14 px-6 py-[clamp(4.5rem,11vh,8rem)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Reveal>
              <h2
                className="max-w-[17ch] font-extrabold tracking-tightest text-ink"
                style={{ fontSize: "clamp(1.9rem, 4vw, 2.9rem)" }}
              >
                Why providers choose MediConnect
              </h2>
            </Reveal>
            <div className="mt-10 space-y-8">
              {WHY.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.1}>
                  <div className="border-t border-hair pt-6">
                    <p className="text-[17px] font-bold text-ink">{w.title}</p>
                    <p className="mt-2.5 max-w-[50ch] text-[15px] leading-relaxed text-ink-soft">{w.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Parallax distance={24}>
            <Photo src="/images/unit-lab.webp" ratio="1/1" />
          </Parallax>
        </div>
      </section>

      {/* verification */}
      <section className="bg-white">
        <div className="mx-auto max-w-[760px] px-6 py-[clamp(4.5rem,11vh,7.5rem)] text-center">
          <FadeInOut>
            <span className="mx-auto flex h-14 w-14 items-center justify-center bg-mint text-green-dark">
              <ShieldCheck size={26} strokeWidth={1.7} />
            </span>
            <h2
              className="mt-7 font-extrabold tracking-tightest text-ink"
              style={{ fontSize: "clamp(1.7rem, 3.4vw, 2.5rem)" }}
            >
              Verification is required
            </h2>
            <p className="mx-auto mt-5 max-w-[48ch] text-[16px] leading-relaxed text-ink-soft">
              To protect patients, you upload your professional license during
              onboarding. You cannot see patients until our team verifies it,
              usually within 24 hours.
            </p>
            <Link
              href="/register"
              className="mt-9 inline-flex items-center gap-2 bg-green px-7 py-3.5 text-[15px] font-semibold text-white transition-colors duration-500 ease-expo hover:bg-green-deep"
            >
              Start your application <ArrowRight size={17} />
            </Link>
          </FadeInOut>
        </div>
      </section>
    </MarketingLayout>
  );
}
