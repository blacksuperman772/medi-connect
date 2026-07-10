"use client";

import { Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { Star, Phone, Flag, GraduationCap, Languages, Building2 } from "lucide-react";
import Shell from "@/components/Shell";
import { Badge, Button, Card, EmptyState, VerifiedBadge } from "@/components/ui";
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
      <Card className="overflow-hidden mb-4">
        <div className="bg-gradient-to-br from-[#1D4ED8] to-[#4F46E5] p-6 text-white">
          <div className="flex items-center gap-4">
            <span className="w-16 h-16 rounded-full bg-white/20 backdrop-blur font-bold flex items-center justify-center text-2xl">
              {doctor.name.replace("Dr. ", "").charAt(0)}
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg font-bold">{doctor.name}</h1>
                <span className="[&>span]:!text-white/90">
                  <VerifiedBadge />
                </span>
              </div>
              <p className="text-white/85 text-sm">{doctor.specialty}</p>
              <p className="flex items-center gap-1 text-xs text-white/75 mt-1">
                <Star size={13} fill="currentColor" /> {doctor.rating} ·{" "}
                {doctor.totalConsultations.toLocaleString()} consultations
              </p>
            </div>
          </div>
        </div>
        <div className="p-5 space-y-4">
          <p className="text-sm text-text-secondary leading-relaxed">
            {doctor.bio}
          </p>
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <p className="flex items-center gap-2 text-text-secondary">
              <Building2 size={16} className="text-brand-teal shrink-0" />
              {doctor.hospital}, {doctor.city}
            </p>
            <p className="flex items-center gap-2 text-text-secondary">
              <GraduationCap size={16} className="text-brand-teal shrink-0" />
              {doctor.qualifications.join(" · ")}
            </p>
            <p className="flex items-center gap-2 text-text-secondary">
              <Languages size={16} className="text-brand-teal shrink-0" />
              {doctor.languages.join(", ")}
            </p>
            <p className="text-text-secondary">
              <Badge tone="teal">{doctor.yearsExperience} years experience</Badge>
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-5 mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-text-muted">Video consultation</p>
          <p className="text-xl font-bold text-brand-navy">{naira(doctor.fee)}</p>
        </div>
        <Button
          href={`/patient/doctors/${doctor.id}/book${caseId ? `?caseId=${caseId}` : ""}`}
        >
          Book consultation
        </Button>
      </Card>

      <div className="flex gap-2">
        <Button
          variant="secondary"
          onClick={() => alert("Call +234 800 000 0000 (demo)")}
          className="flex-1"
        >
          <Phone size={16} /> Click to call
        </Button>
        <Button
          variant="ghost"
          onClick={() =>
            alert("Report submitted. Our team will review within 24 hours.")
          }
          className="flex-1 !text-red-600"
        >
          <Flag size={16} /> Report
        </Button>
      </div>
      <p className="text-xs text-text-muted text-center mt-4 max-w-sm mx-auto">
        Booking through MediConnect keeps your full history with Dio — off-platform
        visits can&apos;t be followed up or protected.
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
