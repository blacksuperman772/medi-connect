"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import {
  Bell,
  Home,
  MessageCircleHeart,
  Pill,
  ShoppingCart,
  Stethoscope,
  Clock,
  LogOut,
  Settings,
  Signal,
  ShieldCheck,
  FileText,
  X,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { Role } from "@/lib/types";
import { COUNTRIES, CountryCode, LANGUAGE_NAMES, getCountry } from "@/lib/config/countries";
import { Logo } from "@/components/brand/Logo";
import { EYEBROW } from "@/components/ui";

/**
 * `bar: false` keeps an item out of the mobile bottom bar — six columns do not
 * fit at 375px. Those routes are reached from the dashboard instead.
 */
const PATIENT_NAV = [
  { href: "/patient/dashboard", label: "Home", icon: Home, bar: true },
  { href: "/patient/dio", label: "Dio", icon: MessageCircleHeart, bar: true },
  { href: "/patient/doctors", label: "Doctors", icon: Stethoscope, bar: true },
  { href: "/patient/pharmacies", label: "Pharmacy", icon: Pill, bar: true },
  { href: "/patient/prescriptions", label: "Prescriptions", icon: FileText, bar: false },
  { href: "/patient/health-history", label: "History", icon: Clock, bar: true },
];

const PATIENT_BAR = PATIENT_NAV.filter((n) => n.bar);

/** In-app page opener: eyebrow, title, optional lead and actions, on a hairline. */
export function PageHead({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <header className="mb-8 border-b border-hair pb-6">
      {eyebrow && <p className={EYEBROW}>{eyebrow}</p>}
      <div className="mt-2 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1
            className="font-extrabold leading-[1.05] tracking-tightest text-ink"
            style={{ fontSize: "clamp(1.6rem, 3.4vw, 2.3rem)" }}
          >
            {title}
          </h1>
          {lead && (
            <p className="mt-3 max-w-[52ch] text-[14.5px] leading-[1.7] text-ink-soft">
              {lead}
            </p>
          )}
        </div>
        {children && (
          <div className="flex shrink-0 flex-wrap items-center gap-3">{children}</div>
        )}
      </div>
    </header>
  );
}

/** Auth + role guard, onboarding guard, and app chrome for signed-in pages. */
export default function Shell({
  role,
  children,
  title,
}: {
  role: Role;
  children: ReactNode;
  title?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [hydrated, setHydrated] = useState(false);
  const user = useApp((s) => s.currentUser);
  const cart = useApp((s) => s.cart);
  const notifications = useApp((s) => s.notifications);
  const markAllRead = useApp((s) => s.markAllRead);
  const logout = useApp((s) => s.logout);
  const dataSaver = useApp((s) => s.dataSaver);
  const toggleDataSaver = useApp((s) => s.toggleDataSaver);
  const countryCode = useApp((s) => s.countryCode);
  const setCountry = useApp((s) => s.setCountry);
  const language = useApp((s) => s.language);
  const setLanguage = useApp((s) => s.setLanguage);
  const patientProfile = useApp((s) => s.patientProfile);
  const providerApplication = useApp((s) => s.providerApplication);
  const [notifOpen, setNotifOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => setHydrated(true), []);

  useEffect(() => {
    if (!hydrated) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (user.role !== role) {
      router.replace(`/${user.role}/dashboard`);
      return;
    }
    // Onboarding guard: an account that never finished setup goes back to it.
    if (user.role === "patient" && !patientProfile) {
      router.replace("/onboarding/patient");
    } else if (
      (user.role === "doctor" || user.role === "nurse" || user.role === "pharmacy") &&
      !providerApplication
    ) {
      router.replace("/onboarding/provider");
    }
  }, [hydrated, user, role, router, patientProfile, providerApplication]);

  const onboardingPending =
    user?.role === "patient"
      ? !patientProfile
      : user?.role === "doctor" || user?.role === "nurse" || user?.role === "pharmacy"
      ? !providerApplication
      : false;

  if (!hydrated || !user || user.role !== role || onboardingPending)
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <p className={EYEBROW}>Loading</p>
      </div>
    );

  const unread = notifications.filter((n) => !n.read).length;
  const isPatient = role === "patient";
  const langs = getCountry(countryCode).languages;
  const iconBtn =
    "relative flex h-10 w-10 items-center justify-center text-ink-mute transition-colors duration-300 hover:text-ink";

  return (
    <div className="min-h-screen bg-white pb-24 md:pb-10">
      <header className="sticky top-0 z-40 border-b border-hair bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-6 px-5 sm:px-8">
          <Link href={`/${role}/dashboard`} aria-label="MediConnect home">
            <Logo size={26} />
          </Link>

          {isPatient && (
            <nav className="hidden items-center gap-1 lg:flex">
              {PATIENT_NAV.map((n) => {
                const active = pathname.startsWith(n.href);
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    className={`whitespace-nowrap px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-300 ${
                      active ? "text-ink" : "text-ink-mute hover:text-ink"
                    }`}
                  >
                    {n.label}
                  </Link>
                );
              })}
            </nav>
          )}

          <div className="flex items-center gap-1">
            {isPatient && (
              <Link href="/patient/cart" className={iconBtn} aria-label="Cart">
                <ShoppingCart size={19} strokeWidth={1.6} />
                {cart.length > 0 && (
                  <span className="absolute right-1 top-1.5 flex h-4 min-w-4 items-center justify-center bg-green-dark px-1 text-[10px] font-bold text-white">
                    {cart.reduce((s, c) => s + c.quantity, 0)}
                  </span>
                )}
              </Link>
            )}

            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen(!notifOpen);
                  setSettingsOpen(false);
                  if (!notifOpen) markAllRead();
                }}
                className={iconBtn}
                aria-label="Notifications"
                aria-expanded={notifOpen}
              >
                <Bell size={19} strokeWidth={1.6} />
                {unread > 0 && (
                  <span className="absolute right-1.5 top-2 h-1.5 w-1.5 bg-blue" />
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 z-50 mt-2 max-h-96 w-[320px] overflow-y-auto border border-hair bg-white">
                  <div className="flex items-center justify-between border-b border-hair px-4 py-3">
                    <p className={EYEBROW}>Notifications</p>
                    <button
                      onClick={() => setNotifOpen(false)}
                      className="text-ink-mute hover:text-ink"
                      aria-label="Close"
                    >
                      <X size={15} />
                    </button>
                  </div>
                  {notifications.length === 0 ? (
                    <p className="px-4 py-10 text-center text-[13px] text-ink-mute">
                      Nothing yet.
                    </p>
                  ) : (
                    notifications.slice(0, 10).map((n) => (
                      <Link
                        key={n.id}
                        href={n.actionUrl || "#"}
                        onClick={() => setNotifOpen(false)}
                        className="block border-b border-hair px-4 py-3.5 last:border-0 hover:bg-canvas"
                      >
                        <p className="text-[13.5px] font-semibold text-ink">{n.title}</p>
                        <p className="mt-1 text-[12.5px] leading-[1.6] text-ink-soft">
                          {n.message}
                        </p>
                      </Link>
                    ))
                  )}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => {
                  setSettingsOpen(!settingsOpen);
                  setNotifOpen(false);
                }}
                className={iconBtn}
                aria-label="Settings"
                aria-expanded={settingsOpen}
              >
                <Settings size={19} strokeWidth={1.6} />
              </button>
              {settingsOpen && (
                <div className="absolute right-0 z-50 mt-2 w-[290px] border border-hair bg-white">
                  <div className="space-y-5 p-5">
                    <div>
                      <p className={EYEBROW}>Language</p>
                      <select
                        value={language}
                        onChange={(e) =>
                          setLanguage(e.target.value as typeof language)
                        }
                        className="mt-2 w-full appearance-none border border-hair bg-white px-3 py-2.5 text-[14px] text-ink outline-none focus:border-blue"
                        aria-label="Language"
                      >
                        {langs.map((l) => (
                          <option key={l} value={l}>
                            {LANGUAGE_NAMES[l]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <p className={EYEBROW}>Country</p>
                      <select
                        value={countryCode}
                        onChange={(e) => setCountry(e.target.value as CountryCode)}
                        className="mt-2 w-full appearance-none border border-hair bg-white px-3 py-2.5 text-[14px] text-ink outline-none focus:border-blue"
                        aria-label="Country"
                      >
                        {Object.values(COUNTRIES).map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.name} ({c.currencySymbol})
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      onClick={toggleDataSaver}
                      role="switch"
                      aria-checked={dataSaver}
                      className="flex w-full items-center justify-between border-t border-hair pt-4 text-[13.5px] text-ink-soft"
                    >
                      <span className="flex items-center gap-2">
                        <Signal size={15} strokeWidth={1.6} /> Data saver
                      </span>
                      <span
                        className={`relative h-5 w-9 transition-colors duration-300 ${
                          dataSaver ? "bg-green-dark" : "bg-hair"
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 h-4 w-4 bg-white transition-all duration-300 ${
                            dataSaver ? "left-[18px]" : "left-0.5"
                          }`}
                        />
                      </span>
                    </button>
                    <Link
                      href="/privacy"
                      onClick={() => setSettingsOpen(false)}
                      className="flex items-center gap-2 border-t border-hair pt-4 text-[13.5px] text-ink-soft hover:text-ink"
                    >
                      <ShieldCheck size={15} strokeWidth={1.6} /> Privacy &amp; data
                    </Link>
                    <p className="border-t border-hair pt-4 text-[11px] text-ink-mute">
                      Powered by KnoxxTech
                    </p>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => {
                logout();
                router.push("/");
              }}
              className={iconBtn}
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut size={19} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1180px] px-5 py-10 sm:px-8">
        {title && <PageHead title={title} />}
        {children}
      </main>

      {isPatient && (
        <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-hair bg-white/95 backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-5">
            {PATIENT_BAR.map(({ href, label, icon: Icon }) => {
              const active = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative flex min-h-[60px] flex-col items-center justify-center gap-1 text-[10.5px] font-medium tracking-[0.04em] transition-colors duration-300 ${
                    active ? "text-ink" : "text-ink-mute"
                  }`}
                >
                  <Icon size={19} strokeWidth={active ? 2 : 1.6} />
                  {label}
                  <span
                    className={`absolute bottom-0 h-0.5 w-8 transition-opacity duration-300 ${
                      active ? "bg-ink opacity-100" : "opacity-0"
                    }`}
                  />
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
