"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { Logo } from "@/components/brand/Logo";
import { Button } from "./controls";
import { CategoryTile } from "./brand";

const TILES = [
  {
    href: "#",
    image: "/images/unit-telehealth.webp",
    eyebrow: "See a doctor",
    title: "Care that remembers",
  },
  {
    href: "#",
    image: "/images/unit-pharmacy.webp",
    eyebrow: "Medication",
    title: "Delivered, genuine",
  },
];

/**
 * Sign-in gate for the app surface.
 *
 * The store is persisted to localStorage, so the signed-in state is only known
 * after mount — rendering the welcome screen before then would flash it at
 * every returning user.
 */
export default function AuthGate({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const user = useApp((s) => s.currentUser);
  const login = useApp((s) => s.login);
  useEffect(() => setMounted(true), []);

  if (!mounted)
    return <div className="flex-1 bg-[var(--sys-bg)]" aria-hidden />;

  if (user) return <>{children}</>;

  return (
    <div className="scroller flex-1 overflow-y-auto bg-[var(--sys-bg)]">
      <div className="status-pad" />
      <div className="flex min-h-full flex-col px-[var(--margin)] pb-safe">
        <div className="pt-8">
          <Logo size={26} />
        </div>

        <div className="pt-10">
          <h1 className="t-display t-display-xl max-w-[12ch]">
            Better care designed
            <br />
            just for <em className="not-italic" style={{ color: "var(--sage)" }}>you</em>
          </h1>
          <p className="t-subhead mt-4 text-[var(--label-secondary)]">
            Your personalised treatment plan awaits
          </p>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3">
          {TILES.map((t) => (
            <CategoryTile key={t.eyebrow} {...t} />
          ))}
        </div>

        <div className="flex-1" />

        <div className="space-y-3 pb-3 pt-10">
          <Button
            variant="filled"
            className="w-full"
            onClick={() => login("patient", undefined, undefined, true)}
          >
            Get started
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => login("patient", undefined, undefined, true)}
          >
            Log in
          </Button>
          <p className="pt-2 text-center t-subhead text-[var(--label-secondary)]">
            New to MediConnect?{" "}
            <span className="font-semibold text-[var(--label)]">Create an account</span>
          </p>
          <p className="pt-1 text-center t-caption text-[var(--label-tertiary)]">
            Demo mode · Dio is a guide, not a diagnosis
          </p>
          <p className="pt-3 text-center t-caption text-[var(--label-tertiary)]">
            Trusted by patients in Lagos, Abuja, Nairobi and Accra
          </p>
        </div>
      </div>
    </div>
  );
}
