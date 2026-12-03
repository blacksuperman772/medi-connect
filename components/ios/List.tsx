"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

/**
 * UITableView inset-grouped style: 16pt side margins, 10pt corners, white
 * rows on the grouped background, and separators inset to line up with the
 * row's text rather than running the full width.
 */
export function Group({
  header,
  footer,
  children,
  className = "",
}: {
  header?: string;
  footer?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`mt-[22px] ${className}`}>
      {header && (
        <h2 className="t-section mb-[7px] px-[calc(var(--margin)+16px)]">{header}</h2>
      )}
      <div
        className="overflow-hidden bg-[var(--sys-bg-tertiary)]"
        style={{
          marginInline: "var(--margin)",
          borderRadius: "var(--radius-group)",
        }}
      >
        {children}
      </div>
      {footer && (
        <p className="t-footnote mt-[7px] px-[calc(var(--margin)+16px)] text-[var(--label-secondary)]">
          {footer}
        </p>
      )}
    </section>
  );
}

/**
 * A list row. `href`/`onClick` make it navigable and add the disclosure
 * chevron; otherwise it is a plain content row.
 *
 * `inset` controls where the separator starts so it aligns with the title,
 * the way UIKit insets by the leading content width.
 */
export function Row({
  title,
  subtitle,
  value,
  leading,
  trailing,
  href,
  onClick,
  destructive,
  last,
  inset = 16,
  chevron = true,
  center,
  children,
}: {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  value?: React.ReactNode;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  destructive?: boolean;
  last?: boolean;
  inset?: number;
  /** Navigable rows show a disclosure chevron; action rows should not. */
  chevron?: boolean;
  /** Centres the label, the way UIKit renders a standalone action row. */
  center?: boolean;
  children?: React.ReactNode;
}) {
  const navigable = Boolean(href || onClick);

  const body = (
    <>
      {leading && <span className="flex shrink-0 items-center">{leading}</span>}
      <span className={`min-w-0 flex-1 py-[11px] ${center ? "text-center" : ""}`}>
        {title && (
          <span
            className="block t-body font-medium"
            style={destructive ? { color: "var(--red)" } : undefined}
          >
            {title}
          </span>
        )}
        {subtitle && (
          <span className="mt-[2px] block t-footnote text-[var(--label-secondary)]">
            {subtitle}
          </span>
        )}
        {children}
      </span>
      {value && (
        /* min-w-0 + truncate: a long value must give way rather than run over
           the title, which a single-word title cannot wrap out of. */
        <span className="min-w-0 shrink truncate text-right t-body text-[var(--label-secondary)]">
          {value}
        </span>
      )}
      {trailing}
      {navigable && chevron && (
        <ChevronRight
          size={17}
          strokeWidth={2.6}
          aria-hidden
          className="-mr-1 shrink-0 text-[var(--label-tertiary)]"
        />
      )}
    </>
  );

  const cls = `relative flex w-full items-center gap-[12px] pl-[16px] pr-[16px] text-left ${
    navigable ? "pressable" : ""
  }`;
  const style = {
    minHeight: "var(--row-min)",
    // The separator is drawn on the row so it can be inset from the leading edge.
    boxShadow: last ? undefined : `inset 0 -0.5px 0 ${inset}px transparent`,
  } as React.CSSProperties;

  const separator = !last && (
    <span
      aria-hidden
      className="pointer-events-none absolute bottom-0 right-0 h-[0.5px] bg-[var(--separator)]"
      style={{ left: inset }}
    />
  );

  if (href)
    return (
      <Link href={href} className={cls} style={style}>
        {body}
        {separator}
      </Link>
    );
  if (onClick)
    return (
      <button type="button" onClick={onClick} className={cls} style={style}>
        {body}
        {separator}
      </button>
    );
  return (
    <div className={cls} style={style}>
      {body}
      {separator}
    </div>
  );
}

/** Rounded-square glyph tile, the Settings.app row icon. */
export function RowIcon({
  children,
  color = "var(--tint)",
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <span
      className="flex items-center justify-center"
      style={{
        width: 29,
        height: 29,
        borderRadius: 7,
        background: color,
        color: color === "var(--tint)" ? "var(--on-tint)" : "#fff",
      }}
    >
      {children}
    </span>
  );
}
