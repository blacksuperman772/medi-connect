"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { ShieldCheck, Inbox } from "lucide-react";

export function Button({
  children,
  onClick,
  href,
  variant = "primary",
  className = "",
  disabled,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold min-h-[44px] px-5 text-[15px] transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none";
  const variants = {
    primary: "bg-brand-teal hover:bg-brand-teal2 text-white shadow-sm",
    secondary:
      "border border-brand-teal text-brand-teal hover:bg-surface-light bg-white",
    ghost: "text-text-secondary hover:bg-surface-light",
    danger: "bg-red-600 hover:bg-red-700 text-white",
  };
  const cls = `${base} ${variants[variant]} ${className}`;
  if (href)
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
}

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
      className={`bg-white rounded-2xl shadow-sm border border-surface-border ${
        hover
          ? "hover:border-brand-teal hover:-translate-y-1 transition-all duration-200"
          : ""
      } ${className}`}
    >
      {children}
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
}: {
  label?: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      {label && (
        <span className="block text-sm font-medium text-text-primary mb-1.5">
          {label}
        </span>
      )}
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-surface-border focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/15 rounded-xl px-4 py-3 text-[16px] outline-none bg-white placeholder:text-text-muted"
      />
    </label>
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
    teal: "bg-surface-light text-brand-teal",
    green: "bg-emerald-50 text-emerald-700",
    yellow: "bg-amber-50 text-amber-700",
    red: "bg-red-50 text-red-700",
    gray: "bg-slate-100 text-slate-600",
    blue: "bg-blue-50 text-blue-700",
    purple: "bg-violet-50 text-violet-700",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function VerifiedBadge() {
  return (
    <span
      className="inline-flex items-center gap-1 text-brand-teal text-xs font-semibold"
      title="License verified by MediConnect"
    >
      <ShieldCheck size={14} />
      Verified
    </span>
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
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-14 h-14 rounded-2xl bg-surface-light flex items-center justify-center mb-4">
        <Inbox className="text-brand-teal" size={26} />
      </div>
      <h3 className="font-bold text-brand-navy mb-1">{title}</h3>
      <p className="text-sm text-text-secondary max-w-xs mb-5">{message}</p>
      {action}
    </div>
  );
}

export function DioDots() {
  return (
    <span className="inline-flex gap-1 items-center px-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-brand-teal animate-dot-bounce"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </span>
  );
}
