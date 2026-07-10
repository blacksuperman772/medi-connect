"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  MessageCircleHeart,
  Stethoscope,
  Pill,
  HeartPulse,
  ShieldCheck,
  ArrowRight,
  Clock,
  Tag,
  Check,
  Star,
} from "lucide-react";
import MarketingLayout from "@/components/marketing/MarketingLayout";
import { useSiteT } from "@/lib/i18n/site";

const ease = [0.16, 1, 0.3, 1] as const;

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

const TESTIMONIALS = [
  { quote: "I described my headache and Dio told me exactly what to buy and where, cheaper than my usual pharmacy. It felt like texting a doctor friend.", name: "Amara Okafor", role: "Patient, Lagos" },
  { quote: "Patients arrive with the case already summarised. I spend the visit treating, not interrogating. It respects my time.", name: "Dr. Emeka Eze", role: "Neurologist, Benin City" },
  { quote: "The referrals land straight in my inventory. Real demand, real orders, verified patients. This is how pharmacy should work.", name: "GoodHealth Pharmacy", role: "Lekki, Lagos" },
];

export default function HomePage() {
  const reduce = useReducedMotion();
  const t = useSiteT();

  const STATS = [
    { n: "75%", label: t("stats.1") },
    { n: "1 : 2,600", label: t("stats.2") },
    { n: "30%", label: t("stats.3") },
  ];
  const STEPS = [
    { icon: MessageCircleHeart, title: t("step1.t"), text: t("step1.d") },
    { icon: Stethoscope, title: t("step2.t"), text: t("step2.d") },
    { icon: Clock, title: t("step3.t"), text: t("step3.d") },
  ];
  const TRUST = [
    { icon: ShieldCheck, title: t("trust.1.t"), text: t("trust.1.d") },
    { icon: Pill, title: t("trust.2.t"), text: t("trust.2.d") },
    { icon: HeartPulse, title: t("trust.3.t"), text: t("trust.3.d") },
  ];

  return (
    <MarketingLayout>
      {/* Hero: asymmetric split */}
      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute -top-32 -right-24 h-[38rem] w-[38rem] rounded-full bg-brand-teal/10 blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-16 md:pt-24 md:pb-20 grid md:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">
          <div>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="inline-flex items-center gap-2 rounded-full bg-surface-light text-brand-teal2 px-3 py-1 text-xs font-semibold"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
              {t("hero.eyebrow")}
            </motion.p>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease }}
              className="font-display font-extrabold text-brand-navy tracking-tight leading-[1.02] text-[2.6rem] sm:text-5xl lg:text-6xl mt-5"
            >
              {t("hero.title")}
            </motion.h1>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease }}
              className="mt-5 text-lg text-text-secondary leading-relaxed max-w-md"
            >
              {t("hero.sub")}
            </motion.p>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.19, ease }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link href="/register" className="inline-flex items-center gap-2 bg-brand-teal text-white font-semibold rounded-xl px-6 py-3.5 hover:bg-brand-teal2 active:translate-y-px transition-all">
                {t("hero.cta")} <ArrowRight size={18} />
              </Link>
              <Link href="/how-it-works" className="inline-flex items-center gap-2 border border-surface-border text-brand-navy font-semibold rounded-xl px-6 py-3.5 hover:border-brand-teal hover:bg-surface-light transition-colors">
                {t("hero.cta2")}
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-xl aspect-[3/4] max-w-md mx-auto md:mx-0 md:ml-auto">
              <Image
                src="/images/hero-patient.webp"
                alt="A woman checking her health on the MediConnect app at home"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-2 sm:left-4 md:-left-8 bg-white rounded-2xl shadow-lg border border-surface-border p-3.5 w-60">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#0D9488] to-[#06B6D4] flex items-center justify-center">
                  <MessageCircleHeart className="text-white" size={15} />
                </span>
                <span className="text-xs font-bold text-brand-navy">Dio</span>
                <span className="ml-auto text-[10px] text-brand-teal font-semibold flex items-center gap-1">
                  <ShieldCheck size={11} /> {t("hero.verified")}
                </span>
              </div>
              <p className="text-xs text-text-secondary leading-snug">{t("hero.card")}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The problem: stat band */}
      <section className="bg-brand-navy text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <Reveal>
            <h2 className="font-display font-bold text-2xl md:text-3xl max-w-xl leading-tight">
              {t("stats.title")}
            </h2>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-3 gap-8 sm:gap-6">
            {STATS.map((s, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="border-t border-white/15 pt-5">
                  <p className="font-display font-extrabold text-4xl md:text-5xl text-brand-cyan">{s.n}</p>
                  <p className="mt-2 text-sm text-white/70 leading-relaxed max-w-[26ch]">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dio: image + text */}
      <section id="dio" className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <Reveal>
            <div className="relative rounded-[2rem] overflow-hidden shadow-lg aspect-[16/10]">
              <Image
                src="/images/doctor-consult.webp"
                alt="A doctor consulting a patient over video on MediConnect"
                fill
                sizes="(max-width: 768px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm font-semibold text-brand-teal mb-3">{t("dio.eyebrow")}</p>
            <h2 className="font-display font-bold text-brand-navy text-3xl md:text-4xl leading-tight">
              {t("dio.title")}
            </h2>
            <p className="mt-4 text-text-secondary leading-relaxed">{t("dio.body")}</p>
            <ul className="mt-6 space-y-3">
              {[t("dio.p1"), t("dio.p2"), t("dio.p3")].map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-surface-light flex items-center justify-center shrink-0">
                    <Check size={13} className="text-brand-teal" />
                  </span>
                  <span className="text-sm text-text-secondary">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* How it works: numbered steps */}
      <section className="bg-surface-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <Reveal>
            <h2 className="font-display font-bold text-brand-navy text-3xl md:text-4xl text-center max-w-xl mx-auto leading-tight">
              {t("steps.title")}
            </h2>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-3 gap-8 md:gap-6">
            {STEPS.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-11 h-11 rounded-xl bg-brand-teal text-white flex items-center justify-center">
                      <s.icon size={22} />
                    </span>
                    <span className="font-display font-extrabold text-3xl text-surface-border">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-semibold text-brand-navy text-lg mb-1.5">{s.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed max-w-xs">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Patient features: bento with image cells */}
      <section id="patients" className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <Reveal>
            <h2 className="font-display font-bold text-brand-navy text-3xl md:text-4xl leading-tight max-w-lg">
              {t("feat.title")}
            </h2>
          </Reveal>
          <div className="mt-10 grid md:grid-cols-3 gap-4 auto-rows-[minmax(180px,auto)]">
            <Reveal className="md:col-span-2 md:row-span-2">
              <div className="relative h-full min-h-[320px] rounded-2xl overflow-hidden">
                <Image src="/images/pharmacy-delivery.webp" alt="Medication delivered to a patient's door" fill sizes="(max-width:768px) 90vw, 60vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/20 to-transparent" />
                <div className="absolute bottom-0 p-6 text-white">
                  <h3 className="font-display font-bold text-2xl">{t("feat.pharm.t")}</h3>
                  <p className="text-sm text-white/85 mt-1 max-w-sm">{t("feat.pharm.d")}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="h-full rounded-2xl bg-surface-light p-6">
                <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center mb-3"><MessageCircleHeart className="text-brand-teal" size={22} /></div>
                <h3 className="font-semibold text-brand-navy">{t("feat.comp.t")}</h3>
                <p className="text-sm text-text-secondary mt-1 leading-relaxed">{t("feat.comp.d")}</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl bg-brand-teal text-white p-6">
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center mb-3"><Tag className="text-white" size={22} /></div>
                <h3 className="font-semibold">{t("feat.cheap.t")}</h3>
                <p className="text-sm text-white/85 mt-1 leading-relaxed">{t("feat.cheap.d")}</p>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="h-full rounded-2xl border border-surface-border p-6">
                <div className="w-11 h-11 rounded-xl bg-surface-light flex items-center justify-center mb-3"><HeartPulse className="text-brand-teal" size={22} /></div>
                <h3 className="font-semibold text-brand-navy">{t("feat.nurse.t")}</h3>
                <p className="text-sm text-text-secondary mt-1 leading-relaxed">{t("feat.nurse.d")}</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-surface-border p-6">
                <div className="w-11 h-11 rounded-xl bg-surface-light flex items-center justify-center mb-3"><Clock className="text-brand-teal" size={22} /></div>
                <h3 className="font-semibold text-brand-navy">{t("feat.history.t")}</h3>
                <p className="text-sm text-text-secondary mt-1 leading-relaxed">{t("feat.history.d")}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Trust: image + text */}
      <section className="bg-surface-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <Reveal className="md:order-2">
            <div className="relative rounded-[2rem] overflow-hidden shadow-lg aspect-[4/5] max-w-sm mx-auto">
              <Image src="/images/nurse-portrait.webp" alt="A verified nurse on MediConnect" fill sizes="(max-width:768px) 80vw, 40vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="md:order-1">
            <h2 className="font-display font-bold text-brand-navy text-3xl md:text-4xl leading-tight">
              {t("trust.title")}
            </h2>
            <div className="mt-8 space-y-6">
              {TRUST.map((tr) => (
                <div key={tr.title} className="flex gap-4">
                  <span className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm"><tr.icon className="text-brand-teal" size={21} /></span>
                  <div>
                    <h3 className="font-semibold text-brand-navy">{tr.title}</h3>
                    <p className="text-sm text-text-secondary leading-relaxed mt-0.5">{tr.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <Reveal>
            <h2 className="font-display font-bold text-brand-navy text-3xl md:text-4xl leading-tight mb-12">
              {t("testi.title")}
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-4">
            {TESTIMONIALS.map((tm, i) => (
              <Reveal key={tm.name} delay={i * 0.08}>
                <figure className="h-full bg-surface-light rounded-2xl p-6 flex flex-col">
                  <div className="flex gap-0.5 mb-4 text-amber-500">
                    {Array.from({ length: 5 }).map((_, k) => <Star key={k} size={14} fill="currentColor" />)}
                  </div>
                  <blockquote className="text-sm text-text-primary leading-relaxed flex-1">
                    &ldquo;{tm.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5">
                    <p className="font-semibold text-brand-navy text-sm">{tm.name}</p>
                    <p className="text-xs text-text-muted">{tm.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-brand-navy">
        <div className="pointer-events-none absolute -bottom-40 left-1/2 -translate-x-1/2 h-[30rem] w-[60rem] rounded-full bg-brand-teal/20 blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center text-white">
          <Reveal>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-tight">
              {t("final.title")}
            </h2>
            <p className="mt-4 text-white/80 max-w-md mx-auto">{t("final.body")}</p>
            <Link href="/register" className="mt-8 inline-flex items-center gap-2 bg-white text-brand-navy font-semibold rounded-xl px-8 py-4 hover:bg-surface-light active:translate-y-px transition-all">
              {t("final.cta")} <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </MarketingLayout>
  );
}
