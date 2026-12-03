"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, User, Stethoscope, HeartPulse, Pill } from "lucide-react";
import { useApp } from "@/lib/store";
import { Role } from "@/lib/types";
import AuthShell from "@/components/AuthShell";
import { EYEBROW } from "@/components/ui";

const ROLES: {
  role: Role;
  title: string;
  desc: string;
  icon: typeof User;
}[] = [
  {
    role: "patient",
    title: "I need care",
    desc: "Talk to Dio, see a doctor, order medication.",
    icon: User,
  },
  {
    role: "doctor",
    title: "I'm a doctor",
    desc: "Consult over video, issue prescriptions.",
    icon: Stethoscope,
  },
  {
    role: "nurse",
    title: "I'm a nurse",
    desc: "Support patients over chat, earn per minute.",
    icon: HeartPulse,
  },
  {
    role: "pharmacy",
    title: "I'm a pharmacy",
    desc: "Fulfil orders routed straight to your inventory.",
    icon: Pill,
  },
];

export default function RoleSelectPage() {
  const router = useRouter();
  const user = useApp((s) => s.currentUser);
  const login = useApp((s) => s.login);

  const choose = (role: Role) => {
    login(role, user?.fullName, user?.email);
    router.push(role === "patient" ? "/onboarding/patient" : "/onboarding/provider");
  };

  return (
    <AuthShell image="/images/clinic-interior.webp">
      <p className={EYEBROW}>Step 1 of 4</p>
      <h1
        className="mt-3 font-extrabold leading-[1.06] tracking-tightest text-ink"
        style={{ fontSize: "clamp(1.7rem, 4vw, 2.2rem)" }}
      >
        How will you use MediConnect?
      </h1>
      <p className="mt-4 text-[14.5px] leading-[1.7] text-ink-soft">
        Providers are licence-verified against the national registry before
        anything goes live to patients.
      </p>

      <div className="mt-9 border-t border-hair">
        {ROLES.map(({ role, title, desc, icon: Icon }) => (
          <button
            key={role}
            onClick={() => choose(role)}
            className="group flex w-full items-center gap-5 border-b border-hair py-5 text-left transition-colors duration-300 hover:bg-canvas"
          >
            <Icon
              size={22}
              strokeWidth={1.3}
              className="shrink-0 text-blue"
              aria-hidden
            />
            <span className="flex-1">
              <span className="block text-[15px] font-bold tracking-tightest text-ink">
                {title}
              </span>
              <span className="mt-1 block text-[13px] leading-[1.6] text-ink-soft">
                {desc}
              </span>
            </span>
            <ArrowRight
              size={17}
              strokeWidth={1.5}
              aria-hidden
              className="shrink-0 text-ink-mute transition-transform duration-300 ease-expo group-hover:translate-x-1 group-hover:text-ink"
            />
          </button>
        ))}
      </div>
    </AuthShell>
  );
}
