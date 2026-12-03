"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useApp } from "@/lib/store";
import { Sex } from "@/lib/types";
import AuthShell from "@/components/AuthShell";
import Stepper from "@/components/onboarding/Stepper";
import {
  Button,
  ChipGroup,
  EYEBROW,
  Input,
  Select,
  Textarea,
} from "@/components/ui";

const STEPS = ["You", "Health", "Safety", "Done"];

const CONDITIONS = [
  "Asthma",
  "Diabetes",
  "Hypertension",
  "Sickle cell",
  "Ulcer",
  "Thyroid",
  "Epilepsy",
  "Heart condition",
  "None",
];

const ALLERGIES = [
  "Penicillin",
  "Sulfa drugs",
  "Aspirin / NSAIDs",
  "Peanuts",
  "Shellfish",
  "Latex",
  "Dust",
  "None",
];

const SEX_OPTIONS: { value: Sex; label: string }[] = [
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
  { value: "other", label: "Other" },
  { value: "undisclosed", label: "Prefer not to say" },
];

/** "None" is exclusive — picking it clears the rest, and vice versa. */
function toggleExclusive(list: string[], value: string) {
  if (value === "None") return list.includes("None") ? [] : ["None"];
  const next = list.filter((v) => v !== "None");
  return next.includes(value) ? next.filter((v) => v !== value) : [...next, value];
}

export default function PatientOnboardingPage() {
  const router = useRouter();
  const user = useApp((s) => s.currentUser);
  const savePatientProfile = useApp((s) => s.savePatientProfile);
  const acceptConsent = useApp((s) => s.acceptConsent);
  const consentAcceptedAt = useApp((s) => s.consentAcceptedAt);

  const [step, setStep] = useState(0);
  const [error, setError] = useState("");

  const [dateOfBirth, setDateOfBirth] = useState("");
  const [sex, setSex] = useState<Sex>("undisclosed");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [conditions, setConditions] = useState<string[]>([]);
  const [allergies, setAllergies] = useState<string[]>([]);
  const [medications, setMedications] = useState("");
  const [ecName, setEcName] = useState("");
  const [ecPhone, setEcPhone] = useState("");
  const [consent, setConsent] = useState(Boolean(consentAcceptedAt));

  // Someone who lands here without an account has nothing to onboard.
  useEffect(() => {
    if (!user) router.replace("/register");
  }, [user, router]);

  const firstName = user?.fullName.split(" ")[0] ?? "there";

  const next = () => {
    setError("");
    if (step === 0) {
      if (!dateOfBirth) return setError("Your date of birth helps Dio judge what's normal for you.");
      const age =
        (Date.now() - new Date(dateOfBirth).getTime()) / (365.25 * 86_400_000);
      if (Number.isNaN(age) || age < 0 || age > 120)
        return setError("That date of birth doesn't look right.");
      if (!city.trim()) return setError("Add your city so we can show nearby doctors and pharmacies.");
      if (!phone.trim()) return setError("A phone number is how a doctor reaches you if a call drops.");
    }
    if (step === 2) {
      if (!consent)
        return setError("We need your consent to process health data before we can continue.");
      savePatientProfile({
        dateOfBirth,
        sex,
        city: city.trim(),
        phone: phone.trim(),
        conditions,
        allergies,
        medications: medications.trim(),
        emergencyContactName: ecName.trim(),
        emergencyContactPhone: ecPhone.trim(),
      });
      acceptConsent();
    }
    setStep((s) => s + 1);
  };

  const back = () => {
    setError("");
    setStep((s) => Math.max(0, s - 1));
  };

  return (
    <AuthShell image="/images/patient-phone.webp">
      <Stepper steps={STEPS} current={step} />

      {step === 0 && (
        <>
          <p className={EYEBROW}>About you</p>
          <h1
            className="mt-3 font-extrabold leading-[1.06] tracking-tightest text-ink"
            style={{ fontSize: "clamp(1.6rem, 3.8vw, 2.1rem)" }}
          >
            Let&apos;s start with the basics, {firstName}.
          </h1>
          <p className="mt-4 text-[14.5px] leading-[1.7] text-ink-soft">
            Dio uses this to judge what&apos;s normal for someone your age, and
            to show you doctors who are actually nearby.
          </p>
          <div className="mt-8 space-y-5">
            <Input
              label="Date of birth"
              type="date"
              value={dateOfBirth}
              onChange={setDateOfBirth}
            />
            <Select
              label="Sex"
              value={sex}
              onChange={(v) => setSex(v as Sex)}
              options={SEX_OPTIONS}
              hint="Some conditions and dosages differ. Skip it if you'd rather not say."
            />
            <Input label="City" value={city} onChange={setCity} placeholder="Lagos" />
            <Input
              label="Phone"
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={setPhone}
              placeholder="+234 801 234 5678"
              hint="Used only for your care — never shared or sold."
            />
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <p className={EYEBROW}>Health baseline</p>
          <h1
            className="mt-3 font-extrabold leading-[1.06] tracking-tightest text-ink"
            style={{ fontSize: "clamp(1.6rem, 3.8vw, 2.1rem)" }}
          >
            What should Dio already know?
          </h1>
          <p className="mt-4 text-[14.5px] leading-[1.7] text-ink-soft">
            This is the part a walk-in clinic asks every single time. Answer it
            once and it&apos;s remembered for every consultation.
          </p>
          <div className="mt-8 space-y-7">
            <ChipGroup
              label="Ongoing conditions"
              options={CONDITIONS}
              selected={conditions}
              onToggle={(v) => setConditions((c) => toggleExclusive(c, v))}
            />
            <ChipGroup
              label="Allergies"
              options={ALLERGIES}
              selected={allergies}
              onToggle={(v) => setAllergies((a) => toggleExclusive(a, v))}
              hint="A doctor sees these before prescribing anything."
            />
            <Textarea
              label="Anything you take regularly"
              value={medications}
              onChange={setMedications}
              rows={3}
              placeholder="e.g. Salbutamol inhaler as needed, Metformin 500mg twice daily"
              hint="Optional. Include supplements if you take them."
            />
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <p className={EYEBROW}>Safety &amp; consent</p>
          <h1
            className="mt-3 font-extrabold leading-[1.06] tracking-tightest text-ink"
            style={{ fontSize: "clamp(1.6rem, 3.8vw, 2.1rem)" }}
          >
            Who do we call if it&apos;s serious?
          </h1>
          <p className="mt-4 text-[14.5px] leading-[1.7] text-ink-soft">
            One person we can reach if you can&apos;t answer. Optional, but it
            matters on the day it matters.
          </p>
          <div className="mt-8 space-y-5">
            <Input
              label="Emergency contact name"
              value={ecName}
              onChange={setEcName}
              placeholder="Chidi Okafor"
            />
            <Input
              label="Emergency contact phone"
              type="tel"
              inputMode="tel"
              value={ecPhone}
              onChange={setEcPhone}
              placeholder="+234 802 987 6543"
            />
            <label className="flex cursor-pointer items-start gap-3 border-t border-hair pt-6">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-green-dark"
              />
              <span className="text-[13px] leading-[1.7] text-ink-soft">
                I consent to my health data being processed to provide my care.
                It is encrypted, never sold, and I can export or delete it at
                any time. See the{" "}
                <Link href="/privacy" className="font-semibold text-blue underline">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <Check size={28} strokeWidth={1.4} className="text-green-dark" aria-hidden />
          <h1
            className="mt-5 font-extrabold leading-[1.06] tracking-tightest text-ink"
            style={{ fontSize: "clamp(1.6rem, 3.8vw, 2.1rem)" }}
          >
            You&apos;re set up, {firstName}.
          </h1>
          <p className="mt-4 text-[14.5px] leading-[1.7] text-ink-soft">
            Dio has your history now. Tell it how you&apos;re feeling and it
            will take it from there — or look around first.
          </p>
          <div className="mt-9 flex flex-col gap-3 border-t border-hair pt-7 sm:flex-row">
            <Button href="/patient/dio" variant="accent" className="flex-1">
              Talk to Dio <ArrowRight size={16} strokeWidth={1.8} />
            </Button>
            <Button href="/patient/dashboard" variant="secondary" className="flex-1">
              Go to dashboard
            </Button>
          </div>
        </>
      )}

      {error && (
        <p className="mt-6 border-l-2 border-red-600 pl-3 text-[13px] text-red-700">
          {error}
        </p>
      )}

      {step < 3 && (
        <div className="mt-9 flex items-center justify-between gap-3 border-t border-hair pt-7">
          {step > 0 ? (
            <Button variant="ghost" onClick={back}>
              <ArrowLeft size={16} strokeWidth={1.8} /> Back
            </Button>
          ) : (
            <Link
              href="/onboarding/role-select"
              className="text-[13px] text-ink-mute transition-colors hover:text-ink"
            >
              Change role
            </Link>
          )}
          <Button onClick={next}>
            {step === 2 ? "Finish" : "Continue"}
            <ArrowRight size={16} strokeWidth={1.8} />
          </Button>
        </div>
      )}
    </AuthShell>
  );
}
