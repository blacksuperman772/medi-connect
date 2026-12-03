"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useApp } from "@/lib/store";
import { isRTL } from "@/lib/config/languages";
import { useSiteT, SiteKey } from "@/lib/i18n/site";
import GlobalLanguageSwitcher from "./GlobalLanguageSwitcher";
import { Logo, Logomark } from "@/components/brand/Logo";
import { PANEL_PAD } from "./Inset";

const NAV: { href: string; key: SiteKey }[] = [
  { href: "/how-it-works", key: "nav.how" },
  { href: "/for-providers", key: "nav.providers" },
  { href: "/about", key: "nav.about" },
  { href: "/faq", key: "nav.faq" },
  { href: "/contact", key: "nav.contact" },
];

const FOOTER_GROUPS: { title: SiteKey; links: { href: string; key: SiteKey }[] }[] = [
  {
    title: "footer.product",
    links: [
      { href: "/how-it-works", key: "nav.how" },
      { href: "/#dio", key: "dio.eyebrow" },
      { href: "/for-providers", key: "nav.providers" },
    ],
  },
  {
    title: "footer.company",
    links: [
      { href: "/about", key: "nav.about" },
      { href: "/contact", key: "nav.contact" },
      { href: "/faq", key: "nav.faq" },
    ],
  },
];

/**
 * `overlay` drops the nav inside the page's opening photo panel: no bar, no
 * background, white type. It scrolls away with the hero rather than sticking,
 * which is what keeps the opening frame clean.
 */
export default function MarketingLayout({
  children,
  overlay = false,
}: {
  children: React.ReactNode;
  overlay?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false);
  const pathname = usePathname();
  const language = useApp((s) => s.language);
  const setLanguage = useApp((s) => s.setLanguage);
  const t = useSiteT();
  const rtl = isRTL(language);

  useEffect(() => {
    if (overlay) return;
    const onScroll = () => setLifted(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const light = overlay; // light type, dark backdrop

  return (
    <div dir={rtl ? "rtl" : "ltr"} className="min-h-screen flex flex-col bg-white">
      <header
        className={
          overlay
            ? "absolute inset-x-0 top-0 z-50 px-3 sm:px-4 pt-3 sm:pt-4"
            : `sticky top-0 z-50 transition-all duration-500 ease-expo ${
                lifted
                  ? "bg-white/85 backdrop-blur-xl border-b border-hair"
                  : "bg-white border-b border-transparent"
              }`
        }
      >
        <div
          className={
            overlay
              ? `${PANEL_PAD} h-16 flex items-center justify-between gap-6`
              : "mx-auto max-w-[1180px] px-6 h-16 flex items-center justify-between gap-6"
          }
        >
          <Link href="/" aria-label="MediConnect home" className="shrink-0">
            <Logo size={28} light={light} />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => {
              const active = pathname === n.href;
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`whitespace-nowrap px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-300 ${
                    light
                      ? active
                        ? "text-white"
                        : "text-white/65 hover:text-white"
                      : active
                      ? "text-ink"
                      : "text-ink-mute hover:text-ink"
                  }`}
                >
                  {t(n.key)}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <GlobalLanguageSwitcher current={language} onChange={setLanguage} />
            <Link
              href="/login"
              className={`whitespace-nowrap text-[13.5px] font-medium transition-colors duration-300 ${
                light ? "text-white/65 hover:text-white" : "text-ink-mute hover:text-ink"
              }`}
            >
              {t("nav.signin")}
            </Link>
            <Link
              href="/register"
              className={`whitespace-nowrap text-[13.5px] font-semibold h-9 px-5 flex items-center transition-colors duration-300 ${
                light
                  ? "border border-white/35 text-white hover:bg-white hover:text-ink"
                  : "bg-ink text-white hover:bg-blue"
              }`}
            >
              {t("nav.start")}
            </Link>
          </div>

          <button
            className={`lg:hidden -mr-2 p-2 ${light ? "text-white" : "text-ink"}`}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <div
            className={`lg:hidden px-6 py-4 ${
              overlay
                ? "bg-ink/95 backdrop-blur-xl border-t border-white/10"
                : "bg-white/95 backdrop-blur-xl border-t border-hair"
            }`}
          >
            <div className="flex flex-col">
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`py-3 text-[15px] font-medium border-b last:border-0 ${
                    light ? "text-white border-white/10" : "text-ink border-hair"
                  }`}
                >
                  {t(n.key)}
                </Link>
              ))}
            </div>
            <div className="pt-4 pb-1">
              <GlobalLanguageSwitcher current={language} onChange={setLanguage} />
            </div>
            <div className="flex gap-2 pt-3">
              <Link
                href="/login"
                className={`flex-1 text-center py-2.5 text-[14px] font-semibold border ${
                  light ? "border-white/35 text-white" : "border-hair text-ink"
                }`}
              >
                {t("nav.signin")}
              </Link>
              <Link
                href="/register"
                className={`flex-1 text-center py-2.5 text-[14px] font-semibold ${
                  light ? "bg-white text-ink" : "bg-ink text-white"
                }`}
              >
                {t("nav.start")}
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-hair bg-white">
        <div className="mx-auto max-w-[1180px] px-6 py-16 grid gap-12 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Logo size={26} />
            <p className="mt-4 text-[14px] leading-relaxed text-ink-mute max-w-[30ch]">
              {t("footer.tagline")}
            </p>
          </div>
          {FOOTER_GROUPS.map((g) => (
            <div key={g.title}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-mute mb-4">
                {t(g.title)}
              </p>
              <ul className="space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[14px] text-ink-soft hover:text-blue transition-colors duration-300"
                    >
                      {t(l.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-mute mb-4">
              {t("footer.legal")}
            </p>
            <ul className="space-y-2.5">
              <li>
                <Link href="/privacy" className="text-[14px] text-ink-soft hover:text-blue transition-colors duration-300">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[14px] text-ink-soft hover:text-blue transition-colors duration-300">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-hair">
          <div className="mx-auto max-w-[1180px] px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[12.5px] text-ink-mute">
              © {new Date().getFullYear()} MediConnect. {t("footer.emergency")}
            </p>
            <Logomark size={20} />
          </div>
        </div>
      </footer>
    </div>
  );
}
