"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { ShieldCheck } from "lucide-react";

/**
 * In-app primitives, in the same editorial language as the marketing site:
 * square corners, hairline rules, no shadows, no gradients. Typography and
 * whitespace carry the hierarchy — containers stay quiet.
 */

/* Shared type scale, mirrored from the marketing pages. */
export const EYEBROW =
  "text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-mute";
export const META = "text-[12.5px] text-ink-mute";

export function Button({
  children,
  onClick,
  href,
  variant = "primary",
  size = "md",
  className = "",
  disabled,
  type = "button",
  ariaLabel,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "accent" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
  ariaLabel?: string;
}) {
  // 44px minimum on md keeps the touch target accessible.
  const sizes = {
    sm: "min-h-[38px] px-4 text-[13px]",
    md: "min-h-[44px] px-5 text-[14px]",
  };
  const base = `inline-flex items-center justify-center gap-2 font-semibold tracking-[-0.01em] transition-colors duration-300 ease-expo disabled:opacity-40 disabled:pointer-events-none ${sizes[size]}`;
  const variants = {
    primary: "bg-ink text-white hover:bg-blue",
    accent: "bg-green-dark text-white hover:bg-green-deep",
    secondary: "border border-hair text-ink hover:border-ink hover:bg-canvas",
    ghost: "text-ink-soft hover:text-ink hover:bg-canvas",
    danger: "bg-red-700 text-white hover:bg-red-800",
  };
  const cls = `${base} ${variants[variant]} ${className}`;
  if (href)
    return (
      <Link href={href} className={cls} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cls}
    >
      {children}
    </button>
  );
}

/** A square hairline panel. The card that stopped being a card. */
export function Card({
  children,
  className = "",
  hover = false,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={`bg-white border border-hair ${
        hover
          ? "transition-colors duration-300 ease-expo hover:border-ink/35"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

/** Section heading with the marketing eyebrow treatment. */
export function SectionHead({
  eyebrow,
  title,
  action,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-3 border-b border-hair pb-3 mb-5 ${className}`}
    >
      <div>
        {eyebrow && <p className={EYEBROW}>{eyebrow}</p>}
        <h2 className="mt-1.5 text-[17px] font-bold tracking-tightest text-ink">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}

export function Input({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
  hint,
  inputMode,
}: {
  label?: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  hint?: string;
  inputMode?: "text" | "numeric" | "tel" | "email";
}) {
  return (
    <label className="block">
      {label && (
        <span className="mb-2 block text-[13px] font-semibold text-ink">
          {label}
        </span>
      )}
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        inputMode={inputMode}
        onChange={(e) => onChange(e.target.value)}
        /* 16px font stops iOS Safari zooming the viewport on focus. */
        className="w-full border border-hair bg-white px-4 py-3 text-[16px] text-ink outline-none transition-colors duration-200 placeholder:text-ink-mute/70 focus:border-blue"
      />
      {hint && <span className="mt-1.5 block text-[12px] text-ink-mute">{hint}</span>}
    </label>
  );
}

export function Textarea({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  hint,
}: {
  label?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      {label && (
        <span className="mb-2 block text-[13px] font-semibold text-ink">
          {label}
        </span>
      )}
      <textarea
        value={value}
        rows={rows}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full resize-none border border-hair bg-white px-4 py-3 text-[16px] leading-[1.6] text-ink outline-none transition-colors duration-200 placeholder:text-ink-mute/70 focus:border-blue"
      />
      {hint && <span className="mt-1.5 block text-[12px] text-ink-mute">{hint}</span>}
    </label>
  );
}

export function Select({
  label,
  value,
  onChange,
  options,
  hint,
}: {
  label?: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  hint?: string;
}) {
  return (
    <label className="block">
      {label && (
        <span className="mb-2 block text-[13px] font-semibold text-ink">
          {label}
        </span>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none border border-hair bg-white px-4 py-3 text-[16px] text-ink outline-none transition-colors duration-200 focus:border-blue"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {hint && <span className="mt-1.5 block text-[12px] text-ink-mute">{hint}</span>}
    </label>
  );
}

/** Multi-select chip group — square, hairline, no pills. */
export function ChipGroup({
  label,
  options,
  selected,
  onToggle,
  hint,
}: {
  label?: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
  hint?: string;
}) {
  return (
    <div>
      {label && (
        <p className="mb-2 text-[13px] font-semibold text-ink">{label}</p>
      )}
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = selected.includes(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(o)}
              className={`min-h-[38px] border px-3.5 text-[13px] font-medium transition-colors duration-200 ${
                on
                  ? "border-ink bg-ink text-white"
                  : "border-hair text-ink-soft hover:border-ink/40 hover:text-ink"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
      {hint && <p className="mt-2 text-[12px] text-ink-mute">{hint}</p>}
    </div>
  );
}

export function Badge({
  children,
  tone = "teal",
}: {
  children: ReactNode;
  tone?: "teal" | "green" | "yellow" | "red" | "gray" | "blue" | "purple";
}) {
  const tones = {
    teal: "border-green-dark/30 text-green-dark",
    green: "border-green-dark/30 text-green-dark",
    yellow: "border-amber-600/30 text-amber-700",
    red: "border-red-600/30 text-red-700",
    gray: "border-hair text-ink-mute",
    blue: "border-blue/30 text-blue",
    purple: "border-blue/30 text-blue",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function VerifiedBadge() {
  return (
    <span
      className="inline-flex items-center gap-1 text-[12px] font-semibold text-green-dark"
      title="License verified by MediConnect"
    >
      <ShieldCheck size={13} strokeWidth={1.6} />
      Verified
    </span>
  );
}

/** A single figure on a hairline, as on the marketing stat row. */
export function Stat({
  figure,
  label,
}: {
  figure: ReactNode;
  label: string;
}) {
  return (
    <div className="border-t border-hair pt-4">
      <p className="text-[clamp(1.5rem,4vw,2rem)] font-extrabold leading-none tracking-tightest text-blue">
        {figure}
      </p>
      <p className="mt-2 text-[12px] uppercase tracking-[0.14em] text-ink-mute">
        {label}
      </p>
    </div>
  );
}

export function EmptyState({
  title,
  message,
  action,
}: {
  title: string;
  message: string;
  action?: ReactNode;
}) {
  return (
    <div className="border-t border-hair py-16 text-center">
      <h3 className="text-[15px] font-bold tracking-tightest text-ink">
        {title}
      </h3>
      <p className="mx-auto mt-2 max-w-[40ch] text-[14px] leading-[1.7] text-ink-soft">
        {message}
      </p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}

export function DioDots() {
  return (
    <span className="inline-flex items-center gap-1 px-1" aria-label="Dio is typing">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-green-dark animate-dot-bounce"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </span>
  );
}
