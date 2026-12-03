"use client";


const SLIDES = [
  {
    eyebrow: "Medi Connect",
    title: "AI-native telehealth operating system",
    sub: "Nigeria-first. Abu Dhabi regional HQ.",
    meta: "Digital Health / AI",
  },
  {
    eyebrow: "Problem",
    title: "Healthcare is broken where it matters most",
    bullets: [
      "1 doctor per 2,600 patients in Nigeria",
      "~30% fake/substandard medicines",
      "Fragmented care: booking, chat, pharmacy, records in silos",
      "No continuity from first symptom to recovery",
    ],
    cta: "The patient carries the story alone",
  },
  {
    eyebrow: "Solution",
    title: "Not another booking app. A healthcare OS.",
    bullets: [
      "Dio — auditable AI assistant across every touchpoint",
      "Triage → matching → scheduling → prescription → pharmacy fulfillment → adherence → follow-up",
      "Safety rails by design: red-flag escalation, provider verification, prescription controls",
      "13 global languages built in from landing page",
    ],
  },
  {
    eyebrow: "MVP loop",
    title: "From symptom to recovery in minutes",
    bullets: [
      "Describe symptoms to Dio",
      "Dio triage + safety check",
      "Verified doctor match + booking",
      "Checkout and pharmacy fulfillment",
      "Adherence check-in after delivery",
    ],
  },
  {
    eyebrow: "Market",
    title: "From emerging-market validation to GCC scale",
    bullets: [
      "Nigeria: real demand, proven pain, willingness to pay",
      "Abu Dhabi: ADGM clarity, hospital partners, insurers, venture builders",
      "Arabic/RTL, insurance integration, hospital partnership as expansion layers",
    ],
  },
  {
    eyebrow: "Traction",
    title: "Shipped. Reviewable. Demo-ready.",
    bullets: [
      "Live multi-role MVP: patient, doctor, nurse, pharmacy, admin",
      "End-to-end demo: Dio triage → doctor match → booking → checkout → delivery",
      "Global language support built in",
      "Healthcare validation interviews pre-designed",
      "Live API: /api/dio/chat production-ready",
    ],
  },
  {
    eyebrow: "Why Hub71",
    title: "Abu Dhabi is the right launchpad",
    bullets: [
      "ADGM: internationally recognised common-law framework",
      "Hub71: capital, hospital partners, insurers, venture builders",
      "0% corporate tax for qualifying activities",
      "Natural proving ground for Arabic localization and insurance integration",
      "Clear pathway to Hub71 Access for regional scaling",
    ],
  },
  {
    eyebrow: "Team & Ask",
    title: "Founder-led. Full-stack. Health-native.",
    bullets: [
      "Solo founder with full-stack shipping ability",
      "Complete MVP already live",
      "Open to clinical advisory and partner introductions",
    ],
    cta: "Ask: venture builder support, payer model design, ADGM incorporation, hospital/insurer intros",
  },
  {
    eyebrow: "Vision",
    title: "From emerging markets to GCC to a global healthcare OS",
    bullets: [
      "Year 1: Nigeria MVP + hospital partnerships",
      "Year 2: Abu Dhabi HQ + ADGM pilot",
      "Year 3: GCC expansion + insurance integration",
      "Year 4+: Globally exportable healthcare OS",
    ],
  },
];

export default function PitchPage() {

  return (
    <div className="min-h-screen bg-brand-navy text-white">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="font-display font-extrabold text-3xl md:text-4xl">
            Medi Connect — Pitch Deck
          </h1>
          <p className="text-sm text-white/70">Hub71 Initiate</p>
        </div>

        <div className="space-y-8">
          {SLIDES.map((s, i) => (
            <section
              key={i}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8"
            >
              {s.eyebrow && (
                <p className="text-xs font-semibold text-brand-teal mb-2">{s.eyebrow}</p>
              )}
              <h2 className="font-display font-bold text-2xl md:text-3xl leading-tight mb-4">
                {s.title}
              </h2>
              <ul className="space-y-2">
                {s.bullets?.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-white/85">
                    <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-brand-teal" />
                    <span className="leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
              {s.sub && (
                <p className="mt-3 text-sm text-white/75">{s.sub}</p>
              )}
              {s.meta && (
                <p className="mt-2 text-xs text-white/60">{s.meta}</p>
              )}
              {s.cta && (
                <p className="mt-4 rounded-xl bg-white/10 p-4 text-sm text-white/90">{s.cta}</p>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
