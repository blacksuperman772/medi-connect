"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * MediConnect graphic language, drawn in code from the brand asset sheet:
 * the flowing wave, the ECG pulse, the dot field and the cross.
 * Used in place of photography so every surface stays exactly on brand.
 */

/** Film-grain overlay. Keeps large gradients from banding and reads premium. */
function Grain({ opacity = 0.055 }: { opacity?: number }) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay"
      style={{ opacity }}
    >
      <filter id="mc-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" />
      </filter>
      <rect width="100%" height="100%" filter="url(#mc-grain)" />
    </svg>
  );
}

/** Soft multi-stop gradient field. The base layer for dark brand panels. */
export function AuraField({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="absolute inset-0 bg-ink" />
      <div
        className="absolute -left-[15%] top-[-30%] h-[80%] w-[70%] rounded-full opacity-60"
        style={{ background: "radial-gradient(circle, #0D6EFD 0%, transparent 68%)", filter: "blur(80px)" }}
      />
      <div
        className="absolute -right-[10%] bottom-[-35%] h-[85%] w-[75%] rounded-full opacity-55"
        style={{ background: "radial-gradient(circle, #00C896 0%, transparent 68%)", filter: "blur(90px)" }}
      />
      <Grain />
    </div>
  );
}

/** The brand's flowing wave, layered. */
export function WaveBand({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const dark = tone === "dark";
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className={dark ? "absolute inset-0 bg-ink" : "absolute inset-0 bg-canvas"} />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="mc-wave-a" x1="0" y1="600" x2="1200" y2="0">
            <stop stopColor={dark ? "#0D6EFD" : "#9FD9FF"} stopOpacity={dark ? "0.75" : "0.5"} />
            <stop offset="1" stopColor="#00C896" stopOpacity={dark ? "0.8" : "0.55"} />
          </linearGradient>
          <linearGradient id="mc-wave-b" x1="1200" y1="0" x2="0" y2="600">
            <stop stopColor="#00C896" stopOpacity={dark ? "0.45" : "0.3"} />
            <stop offset="1" stopColor={dark ? "#0A2540" : "#CDE8FF"} stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          d="M0 392C168 300 322 486 520 418 718 350 806 168 1000 196c92 13 150 62 200 96V600H0Z"
          fill="url(#mc-wave-a)"
        />
        <path
          d="M0 470C150 410 330 540 540 486c210-54 320-186 520-150 60 11 108 38 140 60V600H0Z"
          fill="url(#mc-wave-b)"
        />
      </svg>
      <Grain opacity={dark ? 0.06 : 0.035} />
    </div>
  );
}

/** The ECG pulse from the logomark, drawn on scroll-in. */
export function PulseLine({
  className = "",
  stroke = "#00C896",
  width = 2.4,
  animate = true,
}: {
  className?: string;
  stroke?: string;
  width?: number;
  animate?: boolean;
}) {
  const reduce = useReducedMotion();
  const play = animate && !reduce;
  return (
    <svg
      className={className}
      viewBox="0 0 1200 120"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d="M0 60h300l28-44 34 88 26-62 18 26h94l40-34 34 68 26-50 16 22h214l30-38 32 76 24-54 18 22h266"
        stroke={stroke}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={play ? { pathLength: 0, opacity: 0 } : false}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

/** Dot field from the brand pattern set. */
export function DotField({
  className = "",
  color = "#0A2540",
  opacity = 0.12,
}: {
  className?: string;
  color?: string;
  opacity?: number;
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden="true"
      style={{
        opacity,
        backgroundImage: `radial-gradient(${color} 1px, transparent 1px)`,
        backgroundSize: "22px 22px",
      }}
    />
  );
}

/** Soft luminous orb. Stands in for "protection" and "presence". */
export function OrbShield({ className = "" }: { className?: string }) {
  return (
    <div
      className={`overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-canvas" />
      <DotField opacity={0.08} />
      <div
        className="absolute left-1/2 top-1/2 h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 34% 28%, #FFFFFF 0%, #7BE7CE 26%, #00C896 52%, #0D6EFD 100%)",
          filter: "blur(2px)",
          boxShadow: "0 40px 90px -30px rgba(0,200,150,0.5)",
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-soft-light"
        style={{ background: "radial-gradient(circle at 70% 78%, #0A2540 0%, transparent 60%)" }}
      />
      <Grain opacity={0.04} />
    </div>
  );
}

export type VisualVariant = "aura" | "wave" | "waveLight" | "pulse" | "orb" | "grid";

/**
 * A finished visual panel, sized by its parent. Drop-in replacement for
 * the photographs that used to sit in these slots.
 */
export function BrandVisual({
  variant = "aura",
  className = "",
  label,
}: {
  variant?: VisualVariant;
  className?: string;
  label?: string;
}) {
  const body = (() => {
    switch (variant) {
      case "wave":
        return <WaveBand />;
      case "waveLight":
        return <WaveBand tone="light" />;
      case "orb":
        return <OrbShield className="absolute inset-0" />;
      case "grid":
        return (
          <>
            <div className="absolute inset-0 bg-canvas" />
            <DotField opacity={0.14} />
            <div className="absolute inset-0 flex items-center justify-center">
              <PulseLine className="h-24 w-[78%]" stroke="#0D6EFD" width={2.2} />
            </div>
          </>
        );
      case "pulse":
        return (
          <>
            <div className="absolute inset-0 bg-ink" />
            <div
              className="absolute inset-0 opacity-70"
              style={{
                background:
                  "radial-gradient(70% 90% at 20% 110%, #0D6EFD 0%, transparent 62%), radial-gradient(60% 80% at 90% -10%, #00C896 0%, transparent 60%)",
                filter: "blur(40px)",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <PulseLine className="h-28 w-[82%]" />
            </div>
            <Grain />
          </>
        );
      case "aura":
      default:
        return (
          <>
            <AuraField />
            <div className="absolute inset-x-0 bottom-[7%] flex justify-center">
              <PulseLine className="h-20 w-[72%]" stroke="#2DD4CE" width={2} />
            </div>
          </>
        );
    }
  })();

  return (
    <div
      className={`isolate overflow-hidden ${className}`}
      role="presentation"
    >
      {body}
      {label && (
        <span className="absolute bottom-5 left-6 text-[12px] font-semibold tracking-[0.14em] text-white/55">
          {label.toUpperCase()}
        </span>
      )}
    </div>
  );
}
