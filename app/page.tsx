"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowLeft,
  Pill,
  Stethoscope,
  HeartPulse,
  Activity,
  MapPin,
  Check,
} from "lucide-react";
import MarketingLayout from "@/components/marketing/MarketingLayout";
import Inset, { PANEL_PAD } from "@/components/marketing/Inset";
import { Reveal, FadeInOut, Parallax } from "@/components/motion";
import { useSiteT } from "@/lib/i18n/site";

/* ------------------------------------------------------------------ */
/* shared type scale                                                    */

const EYEBROW =
  "text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-mute";
const H2 = "font-extrabold leading-[1.08] tracking-tightest text-ink";
const H2_SIZE = { fontSize: "clamp(1.75rem, 3.4vw, 2.7rem)" } as const;
const BODY = "text-[15px] leading-[1.78] text-ink-soft";

/* ------------------------------------------------------------------ */
/* 1. hero — inset photo panel, nav sits inside it                      */

function Hero() {
  const t = useSiteT();
  return (
    <Inset className="pt-3 sm:pt-4">
      <div className="relative min-h-[620px] lg:min-h-[86vh]">
        <Image
          src="/images/hero-corridor.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* grade: deep at the base so the copy block holds, open at the top
            so the photograph is still a photograph */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink/92 via-ink/45 to-ink/25"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-ink/55 via-transparent to-transparent"
        />

        <div
          className={`relative flex min-h-[620px] lg:min-h-[86vh] flex-col justify-end ${PANEL_PAD} pb-10 pt-32 sm:pb-14`}
        >
          <Reveal y={18}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-green">
              {t("hero.brand")}
            </p>
          </Reveal>

          <Reveal delay={0.08} y={26}>
            <h1
              className="mt-5 max-w-[15ch] font-extrabold leading-[0.97] tracking-tightest text-white"
              style={{ fontSize: "clamp(2.5rem, 6.4vw, 5.1rem)" }}
            >
              {t("hero.title")}
            </h1>
          </Reveal>

          <Reveal delay={0.16} y={20}>
            <div className="mt-10 flex flex-col gap-8 border-t border-white/15 pt-7 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-[46ch] text-[14px] leading-[1.75] text-white/60">
                {t("hero.sub")}
              </p>
              <div className="flex shrink-0 items-center gap-6">
                <Link
                  href="/register"
                  className="inline-flex h-12 items-center bg-green px-7 text-[14.5px] font-semibold text-ink transition-colors duration-500 ease-expo hover:bg-white"
                >
                  {t("hero.cta")}
                </Link>
                <Link
                  href="/how-it-works"
                  className="group inline-flex items-center gap-2 text-[14.5px] font-medium text-white/75 transition-colors hover:text-white"
                >
                  {t("hero.cta2")}
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-500 ease-expo group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Inset>
  );
}

/* ------------------------------------------------------------------ */
/* 2. introduction — copy left, tall portrait right, stats underneath   */

const STATS = [
  { figure: "70%", key: "stats.1" as const },
  { figure: "1:2,600", key: "stats.2" as const },
  { figure: "10%", key: "stats.3" as const },
];

function Introduction() {
  const t = useSiteT();
  return (
    <section id="dio" className="bg-white">
      <div className="mx-auto max-w-[1180px] px-6 py-[clamp(5rem,13vh,9rem)]">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.82fr] lg:gap-20">
          <div>
            <Reveal>
              <p className={EYEBROW}>{t("dio.eyebrow")}</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className={`mt-5 max-w-[20ch] ${H2}`} style={H2_SIZE}>
                {t("dio.title")}
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className={`mt-7 max-w-[54ch] ${BODY}`}>{t("dio.body")}</p>
            </Reveal>
            <Reveal delay={0.18}>
              <ul className="mt-7 space-y-3">
                {(["dio.p1", "dio.p2", "dio.p3"] as const).map((k) => (
                  <li key={k} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-ink-soft">
                    <Check size={15} className="mt-[5px] shrink-0 text-green-deep" />
                    {t(k)}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Parallax distance={26}>
            <div className="relative aspect-[3/4] w-full">
              <Image
                src="/images/intro-clinician.webp"
                alt="A verified MediConnect doctor"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-top"
              />
            </div>
          </Parallax>
        </div>

        {/* the numbers, on a hairline like the reference */}
        <div className="mt-16 grid gap-10 border-t border-hair pt-10 sm:grid-cols-3 lg:mt-20">
          {STATS.map((s, i) => (
            <Reveal key={s.figure} delay={i * 0.09}>
              <p
                className="font-extrabold leading-none tracking-tightest text-blue"
                style={{ fontSize: "clamp(2rem, 3.6vw, 2.9rem)" }}
              >
                {s.figure}
              </p>
              <p className="mt-3 max-w-[26ch] text-[13.5px] leading-relaxed text-ink-mute">
                {t(s.key)}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. divisions — four thin circle icons on the canvas panel            */

const UNITS = [
  { icon: Activity, key: "feat.comp.t" as const },
  { icon: Stethoscope, key: "feat.history.t" as const },
  { icon: HeartPulse, key: "feat.nurse.t" as const },
  { icon: Pill, key: "feat.pharm.t" as const },
];

function Divisions() {
  const t = useSiteT();
  return (
    <section className="bg-canvas">
      <div className="mx-auto max-w-[1180px] px-6 py-[clamp(5rem,13vh,9rem)]">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <p className={EYEBROW}>Areas of activity</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className={`mt-5 max-w-[12ch] ${H2}`} style={H2_SIZE}>
                {t("feat.title")}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="lg:pt-3">
            <p className={`max-w-[46ch] ${BODY}`}>{t("trust.1.d")}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 lg:mt-24 lg:grid-cols-4">
          {UNITS.map((u, i) => (
            <Reveal key={u.key} delay={i * 0.08}>
              <span className="flex h-[74px] w-[74px] items-center justify-center rounded-full border border-blue/35 text-blue">
                <u.icon size={26} strokeWidth={1.2} />
              </span>
              <p className="mt-6 max-w-[14ch] text-[14.5px] font-bold leading-snug text-ink">
                {t(u.key)}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. quote band — full inset photo, founder line over it               */

function QuoteBand() {
  return (
    <Inset>
      <div className="relative min-h-[420px] lg:min-h-[500px]">
        <Image
          src="/images/quote-care.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div aria-hidden className="absolute inset-0 bg-ink/55" />
        <div
          className={`relative flex min-h-[420px] items-center lg:min-h-[500px] ${PANEL_PAD} py-16`}
        >
          <FadeInOut lift={26}>
            <div className="flex gap-5 sm:gap-8">
              <span
                aria-hidden
                className="select-none font-extrabold leading-[0.7] text-white/30"
                style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}
              >
                &ldquo;
              </span>
              <div>
                <p
                  className="max-w-[24ch] font-semibold italic leading-[1.3] tracking-tight text-white"
                  style={{ fontSize: "clamp(1.4rem, 3.1vw, 2.4rem)" }}
                >
                  I was sick, and I had people I could call. Most people
                  don&rsquo;t. So I built the contact list everyone should
                  have.
                </p>
                <p className="mt-7 text-[13px] leading-relaxed text-white/55">
                  Omoyinmi Iseoluwa
                  <br />
                  Founder, MediConnect
                </p>
              </div>
            </div>
          </FadeInOut>
        </div>
      </div>
    </Inset>
  );
}

/* ------------------------------------------------------------------ */
/* 5. journey — numbered steps on hairlines                             */

const STEPS = [
  { n: "01", t: "step1.t" as const, d: "step1.d" as const, img: "/images/unit-telehealth.webp" },
  { n: "02", t: "step2.t" as const, d: "step2.d" as const, img: "/images/unit-consult.webp" },
  { n: "03", t: "step3.t" as const, d: "step3.d" as const, img: "/images/unit-pharmacy.webp" },
];

function Journey() {
  const t = useSiteT();
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1180px] px-6 py-[clamp(5rem,13vh,9rem)]">
        <Reveal>
          <p className={EYEBROW}>The journey</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className={`mt-5 max-w-[16ch] ${H2}`} style={H2_SIZE}>
            {t("steps.title")}
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="group">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={s.img}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover object-center transition-transform duration-[1200ms] ease-expo group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-6 flex items-baseline gap-4 border-t border-hair pt-5">
                  <span className="text-[12px] font-bold tracking-[0.1em] text-blue">
                    {s.n}
                  </span>
                  <h3 className="text-[17px] font-bold leading-snug text-ink">
                    {t(s.t)}
                  </h3>
                </div>
                <p className="mt-3 max-w-[38ch] text-[14.5px] leading-[1.75] text-ink-soft">
                  {t(s.d)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. reviews — square portrait, quote, arrows                          */

const REVIEWS = [
  {
    quote:
      "Patients reach me with the history already written up. I open the call knowing what I am looking at, which means I spend the consultation treating rather than interviewing.",
    name: "Dr. Adaeze Nwosu",
    role: "General practitioner, Lagos",
    img: "/images/review-doctor.webp",
  },
  {
    quote:
      "Orders arrive with a verified prescription attached, so we are never guessing. Our counter now serves people three states away who could not have reached us before.",
    name: "Tunde Balogun",
    role: "Superintendent pharmacist, Ibadan",
    img: "/images/review-pharmacist.webp",
  },
  {
    quote:
      "I take the everyday questions that never needed a doctor in the first place, on the hours I choose. The mothers I follow up with actually finish their treatment now.",
    name: "Grace Mwangi",
    role: "Registered nurse, Nairobi",
    img: "/images/review-nurse.webp",
  },
];

function Reviews() {
  const t = useSiteT();
  const [i, setI] = useState(0);
  const r = REVIEWS[i];
  const go = (d: number) => setI((p) => (p + d + REVIEWS.length) % REVIEWS.length);

  return (
    <section className="bg-canvas">
      <div className="mx-auto max-w-[1180px] px-6 py-[clamp(5rem,13vh,9rem)]">
        <Reveal>
          <h2 className={`max-w-[14ch] ${H2}`} style={H2_SIZE}>
            {t("testi.title")}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid items-stretch gap-0 bg-white sm:grid-cols-[240px_1fr] lg:mt-16 lg:grid-cols-[300px_1fr]">
            <div className="relative aspect-square w-full">
              <Image
                key={r.img}
                src={r.img}
                alt={r.name}
                fill
                sizes="300px"
                className="object-cover object-top"
              />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-14">
              <p className="max-w-[56ch] text-[15px] leading-[1.85] text-ink-soft">
                {r.quote}
              </p>
              <div className="mt-8 flex items-end justify-between gap-6">
                <div>
                  <p className="text-[14.5px] font-bold text-ink">{r.name}</p>
                  <p className="mt-1 text-[13px] text-ink-mute">{r.role}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() => go(-1)}
                    aria-label="Previous review"
                    className="grid h-10 w-10 place-items-center border border-hair text-ink-mute transition-colors duration-300 hover:border-blue hover:text-blue"
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button
                    onClick={() => go(1)}
                    aria-label="Next review"
                    className="grid h-10 w-10 place-items-center border border-hair text-ink-mute transition-colors duration-300 hover:border-blue hover:text-blue"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. closing band — navy, coverage columns                             */

const COVERAGE = [
  { city: "Lagos", lines: ["Nigeria", "Live — NGN, 112 emergency"] },
  { city: "Abuja", lines: ["Nigeria", "Live — NGN, 112 emergency"] },
  { city: "Nairobi", lines: ["Kenya", "In onboarding — KES"] },
  { city: "Accra", lines: ["Ghana", "In onboarding — GHS"] },
];

function Closing() {
  const t = useSiteT();
  return (
    <Inset className="pb-3 sm:pb-4">
      <div className={`bg-ink ${PANEL_PAD} py-[clamp(4rem,10vh,7rem)]`}>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <FadeInOut lift={22}>
            <h2
              className="max-w-[17ch] font-extrabold leading-[1.1] tracking-tightest text-white"
              style={{ fontSize: "clamp(1.7rem, 3.4vw, 2.6rem)" }}
            >
              {t("final.title")}
            </h2>
            <p className="mt-5 max-w-[42ch] text-[14.5px] leading-[1.75] text-white/55">
              {t("final.body")}
            </p>
            <Link
              href="/register"
              className="mt-9 inline-flex h-12 items-center border border-white/35 px-7 text-[14.5px] font-semibold text-white transition-colors duration-500 ease-expo hover:bg-green hover:border-green hover:text-ink"
            >
              {t("final.cta")}
            </Link>
          </FadeInOut>

          <div className="shrink-0 lg:w-[300px]">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/patient-phone.webp"
                alt=""
                fill
                sizes="300px"
                className="object-cover object-center opacity-85"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/12 pt-10 lg:mt-20">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[120px_repeat(4,1fr)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
              Coverage
            </p>
            {COVERAGE.map((c) => (
              <div key={c.city} className="flex gap-2.5">
                <MapPin size={14} className="mt-[3px] shrink-0 text-green" />
                <div>
                  <p className="text-[13.5px] font-bold text-white">{c.city}</p>
                  {c.lines.map((l) => (
                    <p key={l} className="mt-1 text-[12.5px] leading-relaxed text-white/45">
                      {l}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Inset>
  );
}

/* ------------------------------------------------------------------ */

export default function HomePage() {
  return (
    <MarketingLayout overlay>
      <Hero />
      <Introduction />
      <Divisions />
      <QuoteBand />
      <Journey />
      <Reviews />
      <Closing />
    </MarketingLayout>
  );
}
