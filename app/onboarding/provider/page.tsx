"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, ShieldCheck } from "lucide-react";
import { useApp } from "@/lib/store";
import { ProviderApplication } from "@/lib/types";
import { getCountry } from "@/lib/config/countries";
import AuthShell from "@/components/AuthShell";
import Stepper from "@/components/onboarding/Stepper";
import { Button, EYEBROW, Input, Select } from "@/components/ui";

const STEPS = ["Practice", "Licence", "Review"];

const SPECIALTIES = [
  "General practice",
  "Paediatrics",
  "Obstetrics & gynaecology",
  "Internal medicine",
  "Neurology",
  "Dermatology",
  "Psychiatry",
  "Cardiology",
].map((s) => ({ value: s, label: s }));

const COPY: Record<
  "doctor" | "nurse" | "pharmacy",
  { noun: string; idLabel: string; placeholder: string; nameLabel: string }
> = {
  doctor: {
    noun: "practice",
    idLabel: "Registration number",
    placeholder: "MDCN72104",
    nameLabel: "Full name as registered",
  },
  nurse: {
    noun: "practice",
    idLabel: "Licence number",
    placeholder: "NMCN33915",
    nameLabel: "Full name as registered",
  },
  pharmacy: {
    noun: "pharmacy",
    idLabel: "Premises licence number",
    placeholder: "PCN8820",
    nameLabel: "Registered pharmacy name",
  },
};

export default function ProviderOnboardingPage() {
  const router = useRouter();
  const user = useApp((s) => s.currentUser);
  const countryCode = useApp((s) => s.countryCode);
  const submitProviderApplication = useApp((s) => s.submitProviderApplication);
  const existing = useApp((s) => s.providerApplication);

  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ProviderApplication | null>(existing);

  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [city, setCity] = useState("");
  const [specialty, setSpecialty] = useState(SPECIALTIES[0].value);
  const [licenseNumber, setLicenseNumber] = useState("");

  useEffect(() => {
    if (!user) router.replace("/register");
  }, [user, router]);

  const role = user?.role;
  const isProvider = role === "doctor" || role === "nurse" || role === "pharmacy";

  // A patient (or admin) has no licence to submit.
  useEffect(() => {
    if (user && !isProvider) router.replace("/onboarding/role-select");
  }, [user, isProvider, router]);

  if (!user || !isProvider) return null;

  const country = getCountry(countryCode);
  const registryBody = country.licensing[role];
  const copy = COPY[role];

  const next = () => {
    setError("");
    if (step === 0) {
      if (!fullName.trim()) return setError(`Enter the ${copy.nameLabel.toLowerCase()}.`);
      if (!city.trim()) return setError("Add the city you practise in.");
    }
    if (step === 1) {
      if (!licenseNumber.trim())
        return setError(`Enter your ${registryBody} ${copy.idLabel.toLowerCase()}.`);
      const app = submitProviderApplication({
        type: role,
        fullName: fullName.trim(),
        licenseNumber: licenseNumber.trim(),
        registryBody,
        city: city.trim(),
        specialty: role === "doctor" ? specialty : undefined,
      });
      setResult(app);
    }
    setStep((s) => s + 1);
  };

  const verified = result?.status === "verified";

  return (
    <AuthShell image="/images/providers-hero.webp">
      <Stepper steps={STEPS} current={step} />

      {step === 0 && (
        <>
          <p className={EYEBROW}>Your {copy.noun}</p>
          <h1
            className="mt-3 font-extrabold leading-[1.06] tracking-tightest text-ink"
            style={{ fontSize: "clamp(1.6rem, 3.8vw, 2.1rem)" }}
          >
            Tell us where you practise.
          </h1>
          <p className="mt-4 text-[14.5px] leading-[1.7] text-ink-soft">
            Patients see your city and specialty before they book, so this is
            the first thing they judge you on.
          </p>
          <div className="mt-8 space-y-5">
            <Input label={copy.nameLabel} value={fullName} onChange={setFullName} />
            <Input label="City" value={city} onChange={setCity} placeholder="Lagos" />
            {role === "doctor" && (
              <Select
                label="Primary specialty"
                value={specialty}
                onChange={setSpecialty}
                options={SPECIALTIES}
              />
            )}
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <p className={EYEBROW}>Licence check</p>
          <h1
            className="mt-3 font-extrabold leading-[1.06] tracking-tightest text-ink"
            style={{ fontSize: "clamp(1.6rem, 3.8vw, 2.1rem)" }}
          >
            We verify against {registryBody}.
          </h1>
          <p className="mt-4 text-[14.5px] leading-[1.7] text-ink-soft">
            Every provider on MediConnect is checked against the{" "}
            {country.name} registry. Nothing goes live to a patient until it
            clears.
          </p>
          <div className="mt-8 space-y-5">
            <Input
              label={`${registryBody} ${copy.idLabel.toLowerCase()}`}
              value={licenseNumber}
              onChange={setLicenseNumber}
              placeholder={copy.placeholder}
              hint="Exactly as it appears on your certificate."
            />
          </div>
        </>
      )}

      {step === 2 && result && (
        <>
          {verified ? (
            <ShieldCheck size={28} strokeWidth={1.4} className="text-green-dark" aria-hidden />
          ) : (
            <Clock size={28} strokeWidth={1.4} className="text-amber-600" aria-hidden />
          )}
          <h1
            className="mt-5 font-extrabold leading-[1.06] tracking-tightest text-ink"
            style={{ fontSize: "clamp(1.6rem, 3.8vw, 2.1rem)" }}
          >
            {verified ? "You're verified." : "Sent for manual review."}
          </h1>
          <p className="mt-4 text-[14.5px] leading-[1.7] text-ink-soft">
            {verified
              ? "Your registration cleared the registry check. Patients can find and book you now."
              : "We couldn't match that number automatically. A reviewer checks it by hand — usually within a working day — and you'll get a notification either way."}
          </p>

          <dl className="mt-9 border-t border-hair">
            {[
              [copy.nameLabel, result.fullName],
              ["Registry", `${result.registryBody} #${result.licenseNumber}`],
              ["City", result.city],
              ...(result.specialty ? [["Specialty", result.specialty]] : []),
              ["Result", result.checkMessage ?? "—"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-hair py-3.5"
              >
                <dt className="text-[12px] uppercase tracking-[0.14em] text-ink-mute">
                  {k}
                </dt>
                <dd className="text-right text-[13.5px] text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-9">
            <Button href={`/${role}/dashboard`} variant="accent" className="w-full">
              Go to my dashboard <ArrowRight size={16} strokeWidth={1.8} />
            </Button>
          </div>
        </>
      )}

      {error && (
        <p className="mt-6 border-l-2 border-red-600 pl-3 text-[13px] text-red-700">
          {error}
        </p>
      )}

      {step < 2 && (
        <div className="mt-9 flex items-center justify-between gap-3 border-t border-hair pt-7">
          {step > 0 ? (
            <Button variant="ghost" onClick={() => { setError(""); setStep((s) => s - 1); }}>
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
            {step === 1 ? "Submit for verification" : "Continue"}
            <ArrowRight size={16} strokeWidth={1.8} />
          </Button>
        </div>
      )}
    </AuthShell>
  );
}
