"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/lib/store";
import { Button, EYEBROW, Input } from "@/components/ui";
import AuthShell from "@/components/AuthShell";

export default function RegisterPage() {
  const router = useRouter();
  const login = useApp((s) => s.login);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || password.length < 6) {
      setError("Fill every field. Your password needs at least 6 characters.");
      return;
    }
    // Real sign-up: no demo flag, so onboarding runs for real.
    login("patient", fullName.trim(), email.trim());
    router.push("/onboarding/role-select");
  };

  return (
    <AuthShell
      image="/images/about-care.webp"
      quote={{
        text: "It felt like texting a doctor friend who already knew my history.",
        name: "Amara Okafor",
        role: "Patient, Lagos",
      }}
    >
      <p className={EYEBROW}>Create account</p>
      <h1
        className="mt-3 font-extrabold leading-[1.06] tracking-tightest text-ink"
        style={{ fontSize: "clamp(1.7rem, 4vw, 2.2rem)" }}
      >
        One account for your whole health history.
      </h1>
      <p className="mt-4 text-[14.5px] leading-[1.7] text-ink-soft">
        Takes about two minutes. You tell us your history once, and never
        repeat it in a waiting room again.
      </p>

      <form onSubmit={submit} className="mt-9 space-y-5">
        <Input
          label="Full name"
          value={fullName}
          onChange={setFullName}
          placeholder="Amara Okafor"
        />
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
          placeholder="At least 6 characters"
        />
        {error && (
          <p className="border-l-2 border-red-600 pl-3 text-[13px] text-red-700">
            {error}
          </p>
        )}
        <Button type="submit" className="w-full">
          Continue <ArrowRight size={16} strokeWidth={1.8} />
        </Button>
        <p className="text-[12px] leading-[1.7] text-ink-mute">
          We ask for your health consent in the next step, before anything is
          stored.{" "}
          <Link href="/privacy" className="font-semibold text-blue underline">
            Privacy Policy
          </Link>
          .
        </p>
      </form>

      <p className="mt-7 text-center text-[13.5px] text-ink-soft">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-blue hover:underline">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
