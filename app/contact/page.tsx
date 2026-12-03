"use client";

import { useState } from "react";
import { Mail, MessageSquare, Phone, CheckCircle2 } from "lucide-react";
import MarketingLayout from "@/components/marketing/MarketingLayout";
import PageHero from "@/components/marketing/PageHero";
import { Reveal, FadeInOut } from "@/components/motion";

const CHANNELS = [
  { icon: Mail, title: "Email", detail: "hello@mediconnect.africa" },
  { icon: Phone, title: "Phone", detail: "+234 800 000 0000" },
  { icon: MessageSquare, title: "In-app", detail: "Ask Dio anytime after signing in" },
];

const field =
  "w-full rounded-xl border border-hair bg-white px-4 py-3 text-[16px] text-ink outline-none transition-all duration-300 placeholder:text-ink-mute/70 focus:border-green focus:ring-4 focus:ring-green/12";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) setSent(true);
  };

  return (
    <MarketingLayout>
      <PageHero
        eyebrow="Contact"
        title="Get in touch."
        sub="Questions, partnerships or press. For anything medical or urgent, please use the app or call your local emergency number."
        image="/images/patient-phone.webp"
      />

      <section className="bg-white">
        <div className="mx-auto grid max-w-[1080px] gap-14 px-6 py-[clamp(4rem,11vh,7.5rem)] lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <Reveal>
              <h2 className="text-[1.3rem] font-extrabold tracking-tightest text-ink">
                Reach us directly
              </h2>
            </Reveal>
            <div className="mt-8 space-y-7">
              {CHANNELS.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.09}>
                  <div className="flex items-start gap-4 border-t border-hair pt-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-green-dark">
                      <c.icon size={18} strokeWidth={1.8} />
                    </span>
                    <div>
                      <p className="text-[14px] font-bold text-ink">{c.title}</p>
                      <p className="mt-0.5 text-[14.5px] text-ink-soft">{c.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <FadeInOut lift={24}>
            <div className="rounded-[26px] border border-hair bg-canvas p-7 sm:p-9">
              {sent ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="mx-auto text-green-deep" size={46} />
                  <h3 className="mt-5 text-[1.2rem] font-extrabold tracking-tightest text-ink">
                    Message sent
                  </h3>
                  <p className="mx-auto mt-2 max-w-[34ch] text-[15px] text-ink-soft">
                    Thanks, {name.split(" ")[0]}. We will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5">
                  <label className="block">
                    <span className="mb-2 block text-[13.5px] font-semibold text-ink">Name</span>
                    <input value={name} onChange={(e) => setName(e.target.value)} required className={field} placeholder="Your name" />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[13.5px] font-semibold text-ink">Email</span>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className={field} placeholder="you@example.com" />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[13.5px] font-semibold text-ink">Message</span>
                    <textarea value={message} onChange={(e) => setMessage(e.target.value)} required rows={5} className={`${field} resize-none`} placeholder="How can we help?" />
                  </label>
                  <button
                    type="submit"
                    className="h-12 w-full bg-green text-[15px] font-semibold text-white transition-colors duration-500 ease-expo hover:bg-green-deep active:translate-y-px"
                  >
                    Send message
                  </button>
                </form>
              )}
            </div>
          </FadeInOut>
        </div>
      </section>
    </MarketingLayout>
  );
}
