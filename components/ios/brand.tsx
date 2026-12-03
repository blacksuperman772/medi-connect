"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

/**
 * Brand-level pieces lifted from the reference's visual language: photo
 * category tiles, pastel symptom chips, the pastel well behind product
 * imagery, and the four-stage treatment tracker.
 */

const WELLS = ["mint", "blue", "sand", "blush", "lilac"] as const;
export type Well = (typeof WELLS)[number];

/** Photo tile: eyebrow, bold title, arrow. The reference's entry points. */
export function CategoryTile({
  href,
  image,
  eyebrow,
  title,
}: {
  href: string;
  image: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <Link
      href={href}
      className="pressable-dim group block overflow-hidden"
      style={{ borderRadius: "var(--radius-card)", background: "var(--sys-bg-tertiary)" }}
    >
      <span className="relative block" style={{ aspectRatio: "4/3" }}>
        <Image src={image} alt="" fill sizes="50vw" className="object-cover" />
      </span>
      <span className="flex items-end justify-between gap-2 px-3.5 pb-3.5 pt-3">
        <span className="min-w-0">
          <span className="block t-caption text-[var(--label-secondary)]">{eyebrow}</span>
          <span className="mt-[3px] block t-callout font-semibold leading-tight">
            {title}
          </span>
        </span>
        <ArrowRight
          size={16}
          strokeWidth={2}
          aria-hidden
          className="mb-[2px] shrink-0 text-[var(--label-tertiary)] transition-transform duration-300 group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}

/** Pastel chip, as used for "Customized specifically for:". */
export function Chip({ label, well = "mint" }: { label: string; well?: Well }) {
  return (
    <span
      className="inline-flex items-center whitespace-nowrap px-3 py-[5px] t-caption"
      style={{ background: `var(--well-${well})`, borderRadius: "var(--pill)" }}
    >
      {label}
    </span>
  );
}

/** Deterministic well colour, so a given label always gets the same pastel. */
export function wellFor(seed: string): Well {
  let n = 0;
  for (let i = 0; i < seed.length; i++) n = (n + seed.charCodeAt(i)) % 997;
  return WELLS[n % WELLS.length];
}

/** The soft pastel block product shots sit on. */
export function ProductWell({
  image,
  well = "blue",
  alt = "",
  ratio = "4/3",
}: {
  image?: string;
  well?: Well;
  alt?: string;
  ratio?: string;
}) {
  return (
    <div
      className="relative overflow-hidden"
      style={{
        aspectRatio: ratio,
        background: `var(--well-${well})`,
        borderRadius: "var(--radius-well)",
      }}
    >
      {image && <Image src={image} alt={alt} fill sizes="100vw" className="object-cover" />}
    </div>
  );
}

/**
 * Four-stage treatment tracker. The store's order flow already has exactly
 * these four states, so this reads live status rather than inventing one.
 */
export function Tracker({
  stages,
  current,
}: {
  stages: string[];
  current: number;
}) {
  const pct = stages.length < 2 ? 0 : (current / (stages.length - 1)) * 100;
  return (
    <div>
      <div
        className="relative h-[3px] overflow-hidden"
        style={{ background: "var(--separator)", borderRadius: "var(--pill)" }}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={stages.length - 1}
        aria-valuenow={current}
        aria-label={`Stage ${current + 1} of ${stages.length}: ${stages[current]}`}
      >
        <div
          className="absolute inset-y-0 left-0 transition-[width] duration-700"
          style={{ width: `${pct}%`, background: "var(--tint)", borderRadius: "var(--pill)" }}
        />
      </div>
      <div className="mt-2 flex justify-between">
        {stages.map((s, i) => (
          <span
            key={s}
            className="t-caption2"
            style={{
              color: i <= current ? "var(--label)" : "var(--label-tertiary)",
              fontWeight: i === current ? 600 : 400,
            }}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Strikethrough list price next to the subscription price. */
export function Price({ was, now }: { was?: number; now: string }) {
  return (
    <span className="flex items-baseline gap-2">
      {was !== undefined && (
        <span className="t-subhead text-[var(--label-tertiary)] line-through">
          ₦{was.toLocaleString()}
        </span>
      )}
      <span className="t-headline">{now}</span>
    </span>
  );
}

/** Benefit line with a soft tick, as on the reference's welcome screen. */
export function Benefit({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className="mt-[2px] flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full"
        style={{ background: "var(--well-mint)", color: "var(--tint)" }}
      >
        <Check size={12} strokeWidth={3} />
      </span>
      <span className="t-subhead text-[var(--label-secondary)]">{children}</span>
    </li>
  );
}
