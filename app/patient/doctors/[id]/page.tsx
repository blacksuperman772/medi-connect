"use client";

import { Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { Star, Phone, Flag } from "lucide-react";
import Shell from "@/components/Shell";
import { Button, EYEBROW, EmptyState, VerifiedBadge } from "@/components/ui";
import { doctorById } from "@/lib/demo-data";
import { naira } from "@/lib/types";

function DoctorProfile() {
  const { id } = useParams<{ id: string }>();
  const params = useSearchParams();
  const caseId = params.get("caseId") ?? "";
  const doctor = doctorById(id);

  if (!doctor)
    return (
      <EmptyState
        title="Doctor not found"
        message="This profile may no longer be available."
        action={<Button href="/patient/doctors">Back to doctors</Button>}
      />
    );

  return (
    <>
      <header className="border-b border-hair pb-7">
        <p className={EYEBROW}>{doctor.specialty}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
          <h1
            className="font-extrabold leading-[1.05] tracking-tightest text-ink"
            style={{ fontSize: "clamp(1.6rem, 3.4vw, 2.3rem)" }}
          >
            {doctor.name}
          </h1>
          <VerifiedBadge />
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-[13px] text-ink-soft">
          <Star size={12} fill="currentColor" className="text-amber-500" /> {doctor.rating} ·{" "}
          {doctor.totalConsultations.toLocaleString()} consultations
        </p>
      </header>

      <p className="mt-8 max-w-[62ch] text-[15px] leading-[1.8] text-ink-soft">
        {doctor.bio}
      </p>

      <dl className="mt-9 border-t border-hair">
        {[
          ["Practice", `${doctor.hospital}, ${doctor.city}`],
          ["Qualifications", doctor.qualifications.join(" · ")],
          ["Languages", doctor.languages.join(", ")],
          ["Experience", `${doctor.yearsExperience} years`],
        ].map(([k, v]) => (
          <div
            key={k}
            className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-hair py-3.5"
          >
            <dt className="text-[12px] uppercase tracking-[0.14em] text-ink-mute">{k}</dt>
            <dd className="text-right text-[13.5px] text-ink">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 flex flex-wrap items-end justify-between gap-5 border-t-2 border-ink pt-6">
        <div>
          <p className={EYEBROW}>Video consultation</p>
          <p className="mt-1.5 text-[clamp(1.4rem,3.4vw,1.9rem)] font-extrabold leading-none tracking-tightest text-ink">
            {naira(doctor.fee)}
          </p>
        </div>
        <Button
          variant="accent"
          href={`/patient/doctors/${doctor.id}/book${caseId ? `?caseId=${caseId}` : ""}`}
        >
          Book consultation
        </Button>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => alert("Call +234 800 000 0000 (demo)")}
        >
          <Phone size={14} strokeWidth={1.8} /> Click to call
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() =>
            alert("Report submitted. Our team will review within 24 hours.")
          }
          className="!text-red-700"
        >
          <Flag size={14} strokeWidth={1.8} /> Report
        </Button>
      </div>
      <p className="mt-8 max-w-[54ch] border-t border-hair pt-6 text-[12.5px] leading-[1.7] text-ink-mute">
        Booking through MediConnect keeps your full history with Dio —
        off-platform visits can&apos;t be followed up or protected.
      </p>
    </>
  );
}

export default function DoctorProfilePage() {
  return (
    <Shell role="patient">
      <Suspense>
        <DoctorProfile />
      </Suspense>
    </Shell>
  );
}
