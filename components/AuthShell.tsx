"use client";

import Link from "next/link";
import Image from "next/image";
import { Stethoscope, Check } from "lucide-react";

const POINTS = [
  "Talk to Dio, your AI health companion",
  "Consult verified doctors over video",
  "Genuine medicine delivered to your door",
];

/** Split-screen brand experience for the auth pages. */
export default function AuthShell({
  children,
  quote,
}: {
  children: React.ReactNode;
  quote?: { text: string; name: string; role: string };
}) {
  return (
    <div className="min-h-[100dvh] grid lg:grid-cols-[0.9fr_1.1fr]">
      {/* Brand panel */}
      <div className="relative hidden lg:block overflow-hidden">
        <Image
          src="/images/hero-patient.webp"
          alt=""
          fill
          priority
          sizes="45vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/90 via-brand-navy/70 to-brand-teal/60" />
        <div className="relative h-full flex flex-col justify-between p-10 text-white">
          <Link href="/" className="flex items-center gap-2 font-display font-bold text-lg w-fit">
            <span className="w-9 h-9 rounded-lg bg-brand-teal flex items-center justify-center">
              <Stethoscope size={18} />
            </span>
            MediConnect
          </Link>
          <div>
            <h2 className="font-display font-extrabold text-3xl leading-tight max-w-sm">
              A hospital in your pocket, that never forgets you.
            </h2>
            <ul className="mt-6 space-y-3">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-white/90 text-sm">
                  <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                    <Check size={13} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            {quote && (
              <figure className="mt-8 border-l-2 border-white/30 pl-4 max-w-sm">
                <blockquote className="text-sm text-white/85 leading-relaxed">
                  &ldquo;{quote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-2 text-xs text-white/60">
                  {quote.name} · {quote.role}
                </figcaption>
              </figure>
            )}
          </div>
          <p className="text-xs text-white/50">Powered by KnoxxTech</p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-col items-center justify-center px-4 py-10 bg-white">
        <div className="w-full max-w-md">
          <Link href="/" className="lg:hidden flex items-center justify-center gap-2 font-display font-bold text-brand-navy mb-8">
            <span className="w-9 h-9 rounded-lg bg-brand-teal text-white flex items-center justify-center">
              <Stethoscope size={18} />
            </span>
            MediConnect
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}
