"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { Stethoscope, User, HeartPulse, Pill, ShieldCheck } from "lucide-react";
import { useApp } from "@/lib/store";
import { Button, Input } from "@/components/ui";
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

  const enter = (role: Role) => {
    login(role);
    router.push(`/${role}/dashboard`);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Enter your email and password.");
      return;
    }
    login("patient", email.split("@")[0], email);
    router.push("/patient/dashboard");
  };

  return (
    <AuthShell
      quote={{
        text: "Patients arrive with the case already summarised. It respects my time.",
        name: "Dr. Emeka Eze",
        role: "Neurologist, Benin City",
      }}
    >
      <h1 className="font-display text-2xl font-bold text-brand-navy mb-1">Welcome back</h1>
      <p className="text-sm text-text-secondary mb-6">
        Sign in to continue your care journey.
      </p>
      <form onSubmit={submit} className="space-y-4">
        <Input label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
        <Input label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button type="submit" className="w-full">Sign in</Button>
      </form>
      <p className="text-sm text-text-secondary mt-4 text-center">
        New here?{" "}
        <Link href="/register" className="text-brand-teal font-semibold">
          Create an account
        </Link>
      </p>

      <div className="mt-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-px flex-1 bg-surface-border" />
          <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Demo mode
          </span>
          <span className="h-px flex-1 bg-surface-border" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {DEMO_ROLES.map(({ role, label, icon: Icon, desc }) => (
            <button
              key={role}
              onClick={() => enter(role)}
              className="flex items-center gap-3 p-3 bg-white rounded-xl border border-surface-border hover:border-brand-teal hover:-translate-y-0.5 transition-all text-left min-h-[44px]"
            >
              <span className="w-9 h-9 rounded-lg bg-surface-light flex items-center justify-center shrink-0">
                <Icon className="text-brand-teal" size={18} />
              </span>
              <span>
                <span className="block text-sm font-semibold text-brand-navy">{label}</span>
                <span className="block text-xs text-text-muted">{desc}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </AuthShell>
  );
}
