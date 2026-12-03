"use client";

import Link from "next/link";
import Image from "next/image";
import { Logo } from "@/components/brand/Logo";

/**
 * Split opener for the auth and onboarding pages: a full-bleed photograph on
 * the left in the same grade as the marketing hero, the form on the right.
 * Square corners, hairlines, no cards.
 */
export default function AuthShell({
  children,
  quote,
  image = "/images/hero-corridor.webp",
}: {
  children: React.ReactNode;
  quote?: { text: string; name: string; role: string };
  image?: string;
}) {
  return (
    <div className="grid min-h-[100dvh] bg-white lg:grid-cols-[0.95fr_1.05fr]">
      {/* Photograph panel */}
      <div className="relative hidden overflow-hidden lg:block">
        <Image src={image} alt="" fill priority sizes="50vw" className="object-cover object-center" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/94 via-ink/60 to-ink/35" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <Link href="/" aria-label="MediConnect home" className="w-fit">
            <Logo size={27} light />
          </Link>
          <div>
            <h2
              className="max-w-[16ch] font-extrabold leading-[1.02] tracking-tightest"
              style={{ fontSize: "clamp(1.9rem, 2.9vw, 2.6rem)" }}
            >
              A hospital in your pocket, that never forgets you.
            </h2>
            {quote && (
              <figure className="mt-10 max-w-[42ch] border-t border-white/20 pt-7">
                <blockquote className="text-[14.5px] italic leading-[1.75] text-white/80">
                  &ldquo;{quote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
                  {quote.name} · {quote.role}
                </figcaption>
              </figure>
            )}
          </div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">
            Powered by KnoxxTech
          </p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-col items-center justify-center px-5 py-14 sm:px-10">
        <div className="w-full max-w-[420px]">
          <Link
            href="/"
            aria-label="MediConnect home"
            className="mb-10 flex justify-center lg:hidden"
          >
            <Logo size={26} />
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}
