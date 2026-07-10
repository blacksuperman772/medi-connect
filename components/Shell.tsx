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
} from "lucide-react";
import { useApp } from "@/lib/store";
import { Role } from "@/lib/types";
import { COUNTRIES, CountryCode } from "@/lib/config/countries";
import LanguageSwitcher from "./LanguageSwitcher";

const PATIENT_NAV = [
  { href: "/patient/dashboard", label: "Home", icon: Home },
  { href: "/patient/dio", label: "Dio", icon: MessageCircleHeart },
  { href: "/patient/doctors", label: "Doctors", icon: Stethoscope },
  { href: "/patient/pharmacies", label: "Pharmacy", icon: Pill },
  { href: "/patient/health-history", label: "History", icon: Clock },
];

/** Auth + role guard and app chrome for signed-in pages. */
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
  const [notifOpen, setNotifOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => setHydrated(true), []);
  useEffect(() => {
    if (!hydrated) return;
    if (!user) router.replace("/login");
    else if (user.role !== role) router.replace(`/${user.role}/dashboard`);
  }, [hydrated, user, role, router]);

  if (!hydrated || !user || user.role !== role)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-4 border-surface-light border-t-brand-teal animate-spin" />
      </div>
    );

  const unread = notifications.filter((n) => !n.read).length;
  const isPatient = role === "patient";

  return (
    <div className="min-h-screen pb-20 md:pb-8">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-surface-border">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link
            href={`/${role}/dashboard`}
            className="flex items-center gap-2 font-display font-bold text-brand-navy"
          >
            <span className="w-8 h-8 rounded-lg bg-brand-teal text-white flex items-center justify-center">
              <Stethoscope size={17} />
            </span>
            MediConnect
          </Link>
          <div className="flex items-center gap-1">
            {isPatient && (
              <Link
                href="/patient/cart"
                className="relative p-2.5 rounded-xl hover:bg-surface-light text-text-secondary"
                aria-label="Cart"
              >
                <ShoppingCart size={20} />
                {cart.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-brand-teal text-white text-[10px] font-bold flex items-center justify-center">
                    {cart.reduce((s, c) => s + c.quantity, 0)}
                  </span>
                )}
              </Link>
            )}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen(!notifOpen);
                  if (!notifOpen) markAllRead();
                }}
                className="relative p-2.5 rounded-xl hover:bg-surface-light text-text-secondary"
                aria-label="Notifications"
              >
                <Bell size={20} />
                {unread > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {unread}
                  </span>
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 max-h-96 overflow-y-auto bg-white rounded-2xl shadow-lg border border-surface-border p-2 z-50">
                  {notifications.length === 0 ? (
                    <p className="text-sm text-text-muted text-center py-8">
                      No notifications yet
                    </p>
                  ) : (
                    notifications.slice(0, 10).map((n) => (
                      <Link
                        key={n.id}
                        href={n.actionUrl || "#"}
                        onClick={() => setNotifOpen(false)}
                        className="block p-3 rounded-xl hover:bg-surface-light"
                      >
                        <p className="text-sm font-semibold text-brand-navy">
                          {n.title}
                        </p>
                        <p className="text-xs text-text-secondary mt-0.5">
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
                onClick={() => setSettingsOpen(!settingsOpen)}
                className="p-2.5 rounded-xl hover:bg-surface-light text-text-secondary"
                aria-label="Settings"
              >
                <Settings size={20} />
              </button>
              {settingsOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-lg border border-surface-border p-4 z-50 space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-text-muted mb-2">
                      Language
                    </p>
                    <LanguageSwitcher />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-text-muted mb-2">
                      Country
                    </p>
                    <select
                      value={countryCode}
                      onChange={(e) => setCountry(e.target.value as CountryCode)}
                      className="w-full bg-white border border-surface-border rounded-lg px-2 py-1.5 text-sm outline-none focus:border-brand-teal"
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
                    className="w-full flex items-center justify-between text-sm text-text-secondary"
                  >
                    <span className="flex items-center gap-2">
                      <Signal size={16} className="text-brand-teal" /> Data saver
                    </span>
                    <span
                      className={`w-10 h-6 rounded-full transition-colors relative ${
                        dataSaver ? "bg-brand-teal" : "bg-surface-border"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${
                          dataSaver ? "left-[18px]" : "left-0.5"
                        }`}
                      />
                    </span>
                  </button>
                  <Link
                    href="/privacy"
                    onClick={() => setSettingsOpen(false)}
                    className="flex items-center gap-2 text-sm text-text-secondary hover:text-brand-teal"
                  >
                    <ShieldCheck size={16} className="text-brand-teal" /> Privacy &amp; data
                  </Link>
                  <p className="text-[11px] text-text-muted pt-1 border-t border-surface-border">
                    Powered by KnoxxTech
                  </p>
                </div>
              )}
            </div>
            <button
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="p-2.5 rounded-xl hover:bg-surface-light text-text-secondary"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        {title && (
          <h1 className="font-display text-xl md:text-2xl font-bold text-brand-navy mb-5">
            {title}
          </h1>
        )}
        {children}
      </main>

      {isPatient && (
        <nav className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-surface-border md:hidden">
          <div className="grid grid-cols-5">
            {PATIENT_NAV.map(({ href, label, icon: Icon }) => {
              const active = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex flex-col items-center justify-center py-2.5 min-h-[56px] text-[11px] font-medium ${
                    active ? "text-brand-teal" : "text-text-muted"
                  }`}
                >
                  <Icon size={21} />
                  <span className="mt-0.5">{label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
