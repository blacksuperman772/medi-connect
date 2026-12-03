"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";

/** Filled / tinted / plain buttons at the iOS 50pt prominent height. */
export function Button({
  children,
  onClick,
  href,
  variant = "filled",
  size = "lg",
  disabled,
  destructive,
  className = "",
  type = "button",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "filled" | "outline" | "tinted" | "plain" | "gray";
  size?: "lg" | "sm";
  disabled?: boolean;
  destructive?: boolean;
  className?: string;
  type?: "button" | "submit";
}) {
  const heights = { lg: 54, sm: 36 };
  // Primary is near-black, not brand green: it carries the most contrast and
  // leaves the green meaning something when it does appear.
  const styles: Record<string, React.CSSProperties> = {
    filled: destructive
      ? { background: "var(--red)", color: "#fff" }
      : { background: "var(--ink-btn)", color: "var(--sys-bg)" },
    outline: {
      background: "transparent",
      color: destructive ? "var(--red)" : "var(--tint)",
      border: "1px solid var(--sage-line)",
    },
    tinted: {
      background: "var(--tint-wash)",
      color: destructive ? "var(--red)" : "var(--tint)",
    },
    gray: { background: "var(--sys-fill-tertiary)", color: "var(--label)" },
    plain: {
      background: "transparent",
      color: destructive ? "var(--red)" : "var(--tint)",
    },
  };
  const cls = `pressable-dim inline-flex items-center justify-center gap-[6px] ${
    size === "lg" ? "px-6 text-[16px] font-medium" : "t-subhead px-4 font-semibold"
  } ${disabled ? "opacity-40" : ""} ${className}`;
  const style: React.CSSProperties = {
    ...styles[variant],
    minHeight: heights[size],
    borderRadius: "var(--pill)",
  };

  if (href && !disabled)
    return (
      <Link href={href} className={cls} style={style}>
        {children}
      </Link>
    );
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls} style={style}>
      {children}
    </button>
  );
}

/** UISearchBar. */
export function SearchField({
  value,
  onChange,
  placeholder = "Search",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div
      className="relative flex items-center"
      style={{
        background: "var(--sys-fill-tertiary)",
        borderRadius: 10,
        height: 36,
      }}
    >
      <Search
        size={16}
        strokeWidth={2.4}
        aria-hidden
        className="pointer-events-none absolute left-[8px] text-[var(--label-secondary)]"
      />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-full w-full bg-transparent pl-[30px] pr-8 t-body outline-none placeholder:text-[var(--label-secondary)]"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-[7px] flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[var(--label-tertiary)] text-white"
        >
          <X size={11} strokeWidth={3} />
        </button>
      )}
    </div>
  );
}

/** UISegmentedControl. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div
      role="tablist"
      className="flex gap-[2px] p-[2px]"
      style={{ background: "var(--sys-fill-tertiary)", borderRadius: 9, height: 32 }}
    >
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            role="tab"
            aria-selected={on}
            onClick={() => onChange(o.value)}
            className="flex-1 transition-all duration-200"
            style={{
              borderRadius: 7,
              background: on ? "var(--sys-bg)" : "transparent",
              boxShadow: on ? "0 3px 8px rgba(0,0,0,.12), 0 3px 1px rgba(0,0,0,.04)" : undefined,
              fontSize: 13,
              lineHeight: "18px",
              fontWeight: on ? 600 : 400,
              letterSpacing: "-0.078px",
            }}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/** UISwitch. */
export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className="relative shrink-0 transition-colors duration-200"
      style={{
        width: 51,
        height: 31,
        borderRadius: 999,
        background: checked ? "var(--tint)" : "rgba(120,120,128,0.16)",
      }}
    >
      <span
        className="absolute top-[2px] transition-all duration-200"
        style={{
          width: 27,
          height: 27,
          borderRadius: 999,
          background: "#fff",
          left: checked ? 22 : 2,
          boxShadow: "0 3px 8px rgba(0,0,0,.15), 0 1px 1px rgba(0,0,0,.16)",
        }}
      />
    </button>
  );
}

/**
 * A modal sheet. iOS presents these from the bottom with a grabber; this is
 * the full-height variant with a cancel/done bar.
 */
export function Sheet({
  open,
  onClose,
  title,
  children,
  done,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  done?: { label: string; onPress: () => void; disabled?: boolean };
}) {
  // Escape closes, and the page behind must not scroll while it is up.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end">
      <button
        aria-label="Close"
        onClick={onClose}
        className="scrim-enter absolute inset-0 bg-black/40"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="sheet-enter relative flex max-h-[92%] flex-col overflow-hidden bg-[var(--sys-bg-secondary)]"
        style={{ borderTopLeftRadius: 10, borderTopRightRadius: 10 }}
      >
        <div className="hairline-b flex items-center justify-between px-[var(--margin)]" style={{ height: 56 }}>
          <button onClick={onClose} className="pressable-dim t-body text-[var(--tint)]">
            Cancel
          </button>
          <span className="t-headline">{title}</span>
          {done ? (
            <button
              onClick={done.onPress}
              disabled={done.disabled}
              className={`pressable-dim t-headline text-[var(--tint)] ${done.disabled ? "opacity-40" : ""}`}
            >
              {done.label}
            </button>
          ) : (
            <span style={{ width: 52 }} />
          )}
        </div>
        <div className="scroller flex-1 overflow-y-auto pb-safe">{children}</div>
      </div>
    </div>
  );
}

/** Hook: true once mounted, for client-only values that would hydrate badly. */
export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}
