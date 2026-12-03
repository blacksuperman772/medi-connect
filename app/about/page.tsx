"use client";

import Link from "next/link";
import { Globe, Heart, ShieldCheck, ArrowRight } from "lucide-react";
import MarketingLayout from "@/components/marketing/MarketingLayout";
import PageHero from "@/components/marketing/PageHero";
import Image from "next/image";
import { DotField } from "@/components/brand/Visuals";
import { Photo } from "@/components/marketing/Photo";
import { Reveal, FadeInOut, Parallax } from "@/components/motion";

const VALUES = [
  { icon: Heart, title: "Patients first", text: "Every decision starts with the person on the other end of the phone, often paying out of pocket, often far from care." },
  { icon: ShieldCheck, title: "Trust is earned", text: "Verified providers, genuine medicine, encrypted data. We refuse to cut corners on safety." },
  { icon: Globe, title: "Built for reach", text: "Designed for real conditions, patchy data, many languages and local currencies, and for every market we grow into." },
];

const STORY = [
  "Across much of Africa, seeing a doctor can mean a long journey, a full day's wage, and no guarantee the medicine at the end is even real. Doctors are leaving faster than they can be replaced. Most people pay for care from their own pocket, with no insurance to soften the blow.",
  "MediConnect answers that with a single companion that carries your health story from the first symptom to full recovery. It triages safely, connects you to verified doctors, sources genuine medication from licensed pharmacies, and never forgets to follow up.",
  "We started in Nigeria because the need is sharpest there. We are built to travel. Every currency, emergency number, licensing body and language is configurable, so the same care can reach the next country without starting over.",
];

export default function AboutPage() {
  return (
    <MarketingLayout>
      <PageHero
        eyebrow="About"
        title="Care should not depend on who you know."
        sub="MediConnect began with a simple, stubborn belief: that where you live and what you earn should not decide whether you get good care."
        image="/images/about-care.webp"
      />

      {/* story, each paragraph easing in and out */}
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto max-w-[760px] px-6 py-[clamp(4.5rem,12vh,8rem)]">
          <div className="space-y-10">
            {STORY.map((p, i) => (
              <FadeInOut key={i} lift={26}>
                <p
                  className="text-ink-soft"
                  style={{ fontSize: "clamp(1.05rem,1.5vw,1.22rem)", lineHeight: 1.75 }}
                >
                  {p}
                </p>
              </FadeInOut>
            ))}
          </div>
        </div>
      </section>

      {/* visual pause */}
      <section className="bg-canvas">
        <div className="mx-auto grid max-w-[1180px] items-center gap-14 px-6 py-[clamp(4rem,10vh,7rem)] lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Parallax distance={22}>
            <Photo src="/images/unit-consult.webp" ratio="4/3" />
          </Parallax>
          <FadeInOut>
            <h2
              className="max-w-[15ch] font-extrabold tracking-tightest text-ink"
              style={{ fontSize: "clamp(1.8rem, 3.6vw, 2.7rem)" }}
            >
              One companion, for the whole journey.
            </h2>
            <p className="mt-5 max-w-[46ch] text-[16px] leading-relaxed text-ink-soft">
              Not a chatbot that forgets you between visits. A record of your
              health that travels with you, and a system that keeps checking in.
            </p>
          </FadeInOut>
        </div>
      </section>

      {/* values */}
      <section className="relative overflow-hidden bg-white">
        <DotField opacity={0.06} />
        <div className="relative mx-auto max-w-[1180px] px-6 py-[clamp(4.5rem,11vh,8rem)]">
          <Reveal>
            <h2
              className="max-w-[14ch] font-extrabold tracking-tightest text-ink"
              style={{ fontSize: "clamp(1.9rem, 4vw, 2.9rem)" }}
            >
              What we hold to
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1} y={34}>
                <div className="h-full rounded-[24px] border border-hair bg-white p-8 transition-all duration-500 ease-expo hover:-translate-y-1 hover:border-green/40 hover:shadow-[0_28px_70px_-48px_rgba(0,200,150,0.6)]">
                  <span className="flex h-12 w-12 items-center justify-center bg-mint text-green-dark">
                    <v.icon size={21} strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-[1.15rem] font-bold text-ink">{v.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* close */}
      <section className="relative isolate overflow-hidden">
        <Image src="/images/hero-corridor.webp" alt="" fill sizes="100vw" className="-z-10 object-cover object-center" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-ink/68" />
        <div className="mx-auto max-w-[1180px] px-6 py-[clamp(4.5rem,12vh,8rem)] text-center">
          <FadeInOut lift={28}>
            <h2
              className="mx-auto max-w-[16ch] font-extrabold leading-tight tracking-tightest text-white"
              style={{ fontSize: "clamp(1.9rem, 4.4vw, 3.2rem)" }}
            >
              Join us early.
            </h2>
            <Link
              href="/register"
              className="mt-9 inline-flex items-center gap-2 bg-white px-8 py-3.5 text-[15px] font-semibold text-ink transition-colors duration-500 ease-expo hover:bg-green"
            >
              Join MediConnect <ArrowRight size={17} />
            </Link>
          </FadeInOut>
        </div>
      </section>
    </MarketingLayout>
  );
}
