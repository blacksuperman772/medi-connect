"use client";

import Link from "next/link";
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
import PageHero from "@/components/marketing/PageHero";
import Image from "next/image";
import { DotField } from "@/components/brand/Visuals";
import { Photo } from "@/components/marketing/Photo";
import { Reveal, FadeInOut, StackCards, Parallax } from "@/components/motion";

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
      <PageHero
        eyebrow="How it works"
        title="From symptom to recovery."
        sub="Every service a hospital provides, triage, doctors, pharmacy and follow-up, delivered through your phone with Dio guiding every step."
        image="/images/clinic-interior.webp"
      >
        <Link
          href="/register"
          className="inline-flex h-12 items-center bg-green px-7 text-[15px] font-semibold text-ink transition-colors duration-500 ease-expo hover:bg-white"
        >
          Get started free
        </Link>
      </PageHero>

      {/* the six steps, stacking as you scroll */}
      <section className="relative bg-canvas">
        <DotField opacity={0.07} />
        <div className="relative mx-auto max-w-[980px] px-6 py-[clamp(4.5rem,11vh,8rem)]">
          <Reveal>
            <h2
              className="max-w-[18ch] font-extrabold tracking-tightest text-ink"
              style={{ fontSize: "clamp(1.9rem, 4.2vw, 3rem)" }}
            >
              Six steps, one continuous line of care.
            </h2>
          </Reveal>

          <div className="mt-14">
            <StackCards
              items={JOURNEY.map((j, i) => (
                <article
                  key={j.title}
                  className="rounded-[26px] border border-hair bg-white p-8 shadow-[0_30px_80px_-55px_rgba(10,37,64,0.5)] sm:p-11"
                >
                  <div className="flex items-start gap-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-mint text-green-dark">
                      <j.icon size={21} strokeWidth={1.8} />
                    </span>
                    <div>
                      <span className="text-[12.5px] font-bold tracking-[0.18em] text-green-deep">
                        0{i + 1}
                      </span>
                      <h3
                        className="mt-2 font-extrabold leading-tight tracking-tightest text-ink"
                        style={{ fontSize: "clamp(1.35rem, 2.3vw, 1.9rem)" }}
                      >
                        {j.title}
                      </h3>
                      <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-ink-soft">
                        {j.text}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            />
          </div>
        </div>
      </section>

      {/* quiet visual break */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-6 py-[clamp(4rem,10vh,7rem)] lg:grid-cols-2 lg:gap-20">
          <Parallax distance={22}>
            <Photo src="/images/unit-telehealth.webp" ratio="4/3" position="top" />
          </Parallax>
          <FadeInOut>
            <h2
              className="max-w-[16ch] font-extrabold tracking-tightest text-ink"
              style={{ fontSize: "clamp(1.7rem, 3.4vw, 2.6rem)" }}
            >
              Nothing starts over the next time you need care.
            </h2>
            <p className="mt-5 max-w-[46ch] text-[16px] leading-relaxed text-ink-soft">
              Dio keeps your history, so the second visit begins where the first
              one ended. Your doctor sees the whole picture, not a blank page.
            </p>
          </FadeInOut>
        </div>
      </section>

      {/* close */}
      <section className="relative isolate overflow-hidden">
        <Image src="/images/quote-care.webp" alt="" fill sizes="100vw" className="-z-10 object-cover object-center" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-ink/68" />
        <div className="mx-auto max-w-[1180px] px-6 py-[clamp(4.5rem,12vh,8rem)] text-center">
          <FadeInOut lift={28}>
            <h2
              className="mx-auto max-w-[16ch] font-extrabold leading-tight tracking-tightest text-white"
              style={{ fontSize: "clamp(1.9rem, 4.4vw, 3.2rem)" }}
            >
              Ready to meet Dio?
            </h2>
            <p className="mx-auto mt-5 max-w-[36ch] text-[16px] text-white/70">
              It takes under a minute to start.
            </p>
            <Link
              href="/register"
              className="mt-9 inline-flex items-center gap-2 bg-white px-8 py-3.5 text-[15px] font-semibold text-ink transition-colors duration-500 ease-expo hover:bg-green"
            >
              Get started free <ArrowRight size={17} />
            </Link>
          </FadeInOut>
        </div>
      </section>
    </MarketingLayout>
  );
}
