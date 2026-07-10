"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Stethoscope, X } from "lucide-react";
import { useApp } from "@/lib/store";
import { isRTL } from "@/lib/config/languages";
import { useSiteT, SiteKey } from "@/lib/i18n/site";
import GlobalLanguageSwitcher from "./GlobalLanguageSwitcher";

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

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`flex items-center gap-2 font-display font-bold text-lg ${light ? "text-white" : "text-brand-navy"}`}>
      <span className="w-8 h-8 rounded-lg bg-brand-teal text-white flex items-center justify-center">
        <Stethoscope size={17} />
      </span>
      MediConnect
    </Link>
  );
}

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const language = useApp((s) => s.language);
  const setLanguage = useApp((s) => s.setLanguage);
  const t = useSiteT();
  const rtl = isRTL(language);

  return (
    <div dir={rtl ? "rtl" : "ltr"} className="min-h-screen flex flex-col bg-white">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-surface-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Logo />
          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname === n.href
                    ? "text-brand-teal"
                    : "text-text-secondary hover:text-brand-navy hover:bg-surface-light"
                }`}
              >
                {t(n.key)}
              </Link>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <GlobalLanguageSwitcher current={language} onChange={setLanguage} />
            <Link
              href="/login"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-brand-teal hover:bg-surface-light"
            >
              {t("nav.signin")}
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-brand-teal text-white hover:bg-brand-teal2 min-h-[40px] flex items-center"
            >
              {t("nav.start")}
            </Link>
          </div>
          <button
            className="md:hidden p-2 -mr-2 text-text-secondary"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t border-surface-border bg-white px-4 py-3 space-y-1">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-text-secondary hover:bg-surface-light"
              >
                {t(n.key)}
              </Link>
            ))}
            <div className="pt-2 pb-1 px-3">
              <GlobalLanguageSwitcher current={language} onChange={setLanguage} />
            </div>
            <div className="flex gap-2 pt-1">
              <Link href="/login" className="flex-1 text-center px-4 py-2.5 rounded-xl text-sm font-semibold border border-brand-teal text-brand-teal">
                {t("nav.signin")}
              </Link>
              <Link href="/register" className="flex-1 text-center px-4 py-2.5 rounded-xl text-sm font-semibold bg-brand-teal text-white">
                {t("nav.start")}
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-brand-navy text-white/80 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid gap-8 md:grid-cols-5">
          <div className="md:col-span-2">
            <Logo light />
            <p className="text-sm text-white/70 mt-3 max-w-xs leading-relaxed">
              {t("footer.tagline")}
            </p>
          </div>
          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="text-sm font-semibold text-white mb-3">{t(group.title)}</p>
              <ul className="space-y-2">
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-white/70 hover:text-white">
                      {t(l.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-sm font-semibold text-white mb-3">{t("footer.legal")}</p>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="text-sm text-white/70 hover:text-white">Privacy</Link></li>
              <li><Link href="/terms" className="text-sm text-white/70 hover:text-white">Terms</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-white/60">
              © {new Date().getFullYear()} MediConnect · Knoxx Holdings. {t("footer.emergency")}
            </p>
            <p className="text-xs text-white/60">{t("footer.powered")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
