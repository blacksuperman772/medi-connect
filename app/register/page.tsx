"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { useApp } from "@/lib/store";
import { Button, Input } from "@/components/ui";
import AuthShell from "@/components/AuthShell";

export default function RegisterPage() {
  const router = useRouter();
  const login = useApp((s) => s.login);
  const acceptConsent = useApp((s) => s.acceptConsent);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || password.length < 6) {
      setError("Fill all fields. Password must be at least 6 characters.");
      return;
    }
    if (!consent) {
      setError("Please accept the Privacy Policy to continue.");
      return;
    }
    login("patient", fullName.trim(), email.trim());
    acceptConsent();
    router.push("/onboarding/role-select");
  };

  return (
    <AuthShell
      quote={{
        text: "It felt like texting a doctor friend who already knew my history.",
        name: "Amara Okafor",
        role: "Patient, Lagos",
      }}
    >
      <h1 className="font-display text-2xl font-bold text-brand-navy mb-1">
        Create your account
      </h1>
      <p className="text-sm text-text-secondary mb-6">
        One account for your whole health journey.
      </p>
      <form onSubmit={submit} className="space-y-4">
        <Input label="Full name" value={fullName} onChange={setFullName} placeholder="Amara Okafor" />
        <Input label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
        <Input label="Password" type="password" value={password} onChange={setPassword} placeholder="At least 6 characters" />
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 w-5 h-5 accent-brand-teal shrink-0"
          />
          <span className="text-xs text-text-secondary leading-relaxed">
            I agree to the{" "}
            <Link href="/privacy" className="text-brand-teal font-semibold underline">
              Privacy Policy
            </Link>{" "}
            and consent to my health data being processed to provide my care.
            It is encrypted, never sold, and I can export or delete it anytime.
          </span>
        </label>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button type="submit" className="w-full">Continue</Button>
      </form>
      <p className="text-sm text-text-secondary mt-5 text-center">
        Already have an account?{" "}
        <Link href="/login" className="text-brand-teal font-semibold">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
