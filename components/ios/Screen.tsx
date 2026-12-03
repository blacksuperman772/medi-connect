"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

/**
 * A screen with a UIKit large-title navigation bar.
 *
 * The behaviour Apple ships and everyone notices when it's missing: the large
 * title scrolls away with the content, the compact title fades in to replace
 * it, and the bar's hairline only appears once content is underneath it.
 */
export default function Screen({
  title,
  largeTitle = true,
  back,
  backLabel = "Back",
  trailing,
  children,
  /** Rendered under the large title, inside the scroll area (e.g. a search field). */
  belowTitle,
  titleSlot,
}: {
  title: string;
  largeTitle?: boolean;
  back?: boolean;
  backLabel?: string;
  trailing?: React.ReactNode;
  children: React.ReactNode;
  belowTitle?: React.ReactNode;
  /** Replaces the default large title while keeping the collapse behaviour. */
  titleSlot?: React.ReactNode;
}) {
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [collapsed, setCollapsed] = useState(!largeTitle);

  useEffect(() => {
    if (!largeTitle) return;
    const el = scrollRef.current;
    if (!el) return;
    // 22px ~= half the large title's cap height, which is where UIKit swaps.
    const onScroll = () => setCollapsed(el.scrollTop > 22);
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [largeTitle]);

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[var(--sys-bg-secondary)]">
      {/* Navigation bar */}
      <header
        className={`absolute inset-x-0 top-0 z-30 material-bar status-pad transition-[box-shadow] duration-200 ${
          collapsed ? "hairline-b" : ""
        }`}
      >
        <div className="relative flex h-[var(--navbar-h)] items-center px-2">
          {back && (
            <button
              onClick={() => router.back()}
              className="pressable-dim -ml-1 flex min-h-[var(--row-min)] items-center pr-2 text-[var(--tint)]"
              aria-label={backLabel}
            >
              <ChevronLeft size={26} strokeWidth={2.4} className="-mr-1" />
              <span className="t-body">{backLabel}</span>
            </button>
          )}
          {/* Compact title: centred, and only visible once the large one has gone */}
          <span
            aria-hidden={!collapsed}
            className={`pointer-events-none absolute inset-x-12 text-center t-headline transition-opacity duration-200 ${
              collapsed ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="block truncate">{title}</span>
          </span>
          <div className="ml-auto flex items-center gap-1">{trailing}</div>
        </div>
      </header>

      {/* Scrolling content */}
      <div ref={scrollRef} className="scroller flex-1 overflow-y-auto">
        {/* Spacer clears the fixed bar (status bar + 44pt) */}
        <div className="status-pad" aria-hidden>
          <div style={{ height: "var(--navbar-h)" }} />
        </div>

        {largeTitle && (
          <div className="px-[var(--margin)] pb-1 pt-1">
            {titleSlot ?? <h1 className="t-display t-display-lg">{title}</h1>}
          </div>
        )}
        {belowTitle && <div className="px-[var(--margin)] pb-1 pt-2">{belowTitle}</div>}

        {children}

        {/* Clears the tab bar + home indicator */}
        <div aria-hidden className="pb-safe">
          <div style={{ height: "calc(var(--tabbar-h) + 16px)" }} />
        </div>
      </div>
    </div>
  );
}
