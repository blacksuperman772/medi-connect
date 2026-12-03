"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Stethoscope, User, HeartPulse, Pill, ShieldCheck } from "lucide-react";
import { useApp } from "@/lib/store";
import { Button, EYEBROW, Input } from "@/components/ui";
import AuthShell from "@/components/AuthShell";
import { Role } from "@/lib/types";

const DEMO_ROLES: { role: Role; label: string; icon: typeof User; desc: string }[] = [
  { role: "patient", label: "Patient", icon: User, desc: "Amara Okafor" },
  { role: "doctor", label: "Doctor", icon: Stethoscope, desc: "Dr. Adaeze Nwosu" },
  { role: "nurse", label: "Nurse", icon: HeartPulse, desc: "Nurse Blessing" },
  { role: "pharmacy", label: "Pharmacy", icon: Pill, desc: "GoodHealth Pharmacy" },
  { role: "admin", label: "Admin", icon: ShieldCheck, desc: "Platform admin" },
];

export default function LoginPage() {
  const router = useRouter();
  const login = useApp((s) => s.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  /** Demo quick-enter: pre-onboarded, lands straight on the dashboard. */
  const enter = (role: Role) => {
    login(role, undefined, undefined, true);
    router.push(`/${role}/dashboard`);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Enter your email and password.");
      return;
    }
    login("patient", email.split("@")[0], email, true);
    router.push("/patient/dashboard");
  };

  return (
    <AuthShell
      image="/images/unit-consult.webp"
      quote={{
        text: "Patients arrive with the case already summarised. It respects my time.",
        name: "Dr. Emeka Eze",
        role: "Neurologist, Benin City",
      }}
    >
      <p className={EYEBROW}>Sign in</p>
      <h1
        className="mt-3 font-extrabold leading-[1.06] tracking-tightest text-ink"
        style={{ fontSize: "clamp(1.7rem, 4vw, 2.2rem)" }}
      >
        Welcome back.
      </h1>
      <p className="mt-4 text-[14.5px] leading-[1.7] text-ink-soft">
        Your history, your doctors, your prescriptions — exactly where you left
        them.
      </p>

      <form onSubmit={submit} className="mt-9 space-y-5">
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="you@example.com"
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          placeholder="••••••••"
        />
        {error && (
          <p className="border-l-2 border-red-600 pl-3 text-[13px] text-red-700">
            {error}
          </p>
        )}
        <Button type="submit" className="w-full">
          Sign in <ArrowRight size={16} strokeWidth={1.8} />
        </Button>
      </form>

      <p className="mt-6 text-center text-[13.5px] text-ink-soft">
        New here?{" "}
        <Link href="/register" className="font-semibold text-blue hover:underline">
          Create an account
        </Link>
      </p>

      <div className="mt-11">
        <p className={`${EYEBROW} border-t border-hair pt-7`}>Demo mode</p>
        <p className="mt-2 text-[13px] leading-[1.6] text-ink-mute">
          Jump straight into any role with pre-filled data.
        </p>
        <div className="mt-5 border-t border-hair">
          {DEMO_ROLES.map(({ role, label, icon: Icon, desc }) => (
            <button
              key={role}
              onClick={() => enter(role)}
              className="group flex w-full items-center gap-4 border-b border-hair py-3.5 text-left transition-colors duration-300 hover:bg-canvas"
            >
              <Icon size={17} strokeWidth={1.4} className="shrink-0 text-blue" aria-hidden />
              <span className="flex-1">
                <span className="block text-[13.5px] font-semibold text-ink">{label}</span>
                <span className="block text-[12px] text-ink-mute">{desc}</span>
              </span>
              <ArrowRight
                size={15}
                strokeWidth={1.5}
                aria-hidden
                className="shrink-0 text-ink-mute transition-transform duration-300 ease-expo group-hover:translate-x-1 group-hover:text-ink"
              />
            </button>
          ))}
        </div>
      </div>
    </AuthShell>
  );
}
