"use client";

import { useState } from "react";
import { Mail, MessageSquare, Phone, CheckCircle2 } from "lucide-react";
import MarketingLayout from "@/components/marketing/MarketingLayout";

const CHANNELS = [
  { icon: Mail, title: "Email", detail: "hello@mediconnect.africa" },
  { icon: Phone, title: "Phone", detail: "+234 800 000 0000" },
  { icon: MessageSquare, title: "In-app", detail: "Ask Dio anytime after signing in" },
];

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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-12">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-brand-navy mb-3">Get in touch</h1>
          <p className="text-text-secondary leading-relaxed mb-8">
            Questions, partnerships, or press, we&apos;d love to hear from you.
            For anything medical or urgent, please use the app or call your local
            emergency number.
          </p>
          <div className="space-y-4">
            {CHANNELS.map((c) => (
              <div key={c.title} className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-surface-light flex items-center justify-center"><c.icon className="text-brand-teal" size={20} /></span>
                <div>
                  <p className="text-sm font-semibold text-brand-navy">{c.title}</p>
                  <p className="text-sm text-text-secondary">{c.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-surface-border p-6">
          {sent ? (
            <div className="text-center py-10">
              <CheckCircle2 className="text-brand-green mx-auto mb-3" size={48} />
              <h2 className="font-bold text-brand-navy mb-1">Message sent</h2>
              <p className="text-sm text-text-secondary">Thanks, {name.split(" ")[0]}, we&apos;ll get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <label className="block">
                <span className="block text-sm font-medium text-text-primary mb-1.5">Name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full border border-surface-border focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/15 rounded-xl px-4 py-3 text-[16px] outline-none" />
              </label>
              <label className="block">
                <span className="block text-sm font-medium text-text-primary mb-1.5">Email</span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full border border-surface-border focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/15 rounded-xl px-4 py-3 text-[16px] outline-none" />
              </label>
              <label className="block">
                <span className="block text-sm font-medium text-text-primary mb-1.5">Message</span>
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} required rows={4} className="w-full border border-surface-border focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/15 rounded-xl px-4 py-3 text-[16px] outline-none resize-none" />
              </label>
              <button type="submit" className="w-full bg-brand-teal hover:bg-brand-teal2 text-white font-semibold rounded-xl py-3 min-h-[44px]">Send message</button>
            </form>
          )}
        </div>
      </div>
    </MarketingLayout>
  );
}
