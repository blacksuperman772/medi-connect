"use client";

import { Suspense, useMemo, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { addDays, format, setHours, setMinutes, startOfDay } from "date-fns";
import { CalendarCheck, CheckCircle2 } from "lucide-react";
import Shell from "@/components/Shell";
import { Button, Card, EmptyState } from "@/components/ui";
import { doctorById } from "@/lib/demo-data";
import { useApp } from "@/lib/store";
import { naira } from "@/lib/types";

const SLOT_HOURS = [9, 10, 11, 12, 14, 15, 16, 17];

function Booking() {
  const { id } = useParams<{ id: string }>();
  const params = useSearchParams();
  const caseId = params.get("caseId") ?? undefined;
  const doctor = doctorById(id);
  const bookConsultation = useApp((s) => s.bookConsultation);

  const days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(startOfDay(new Date()), i + 1)),
    []
  );
  const [day, setDay] = useState(days[0]);
  const [hour, setHour] = useState<number | null>(null);
  const [booked, setBooked] = useState(false);

  if (!doctor)
    return (
      <EmptyState
        title="Doctor not found"
        message="This profile may no longer be available."
        action={<Button href="/patient/doctors">Back to doctors</Button>}
      />
    );

  if (booked)
    return (
      <div className="flex flex-col items-center text-center py-16">
        <CheckCircle2 className="text-brand-green mb-4" size={56} />
        <h2 className="text-xl font-bold text-brand-navy mb-1">
          Consultation booked
        </h2>
        <p className="text-sm text-text-secondary max-w-xs mb-6">
          {doctor.name} will see you on{" "}
          {format(setMinutes(setHours(day, hour!), 0), "EEEE d MMMM 'at' h:mm a")}.
          You&apos;ll get a reminder before your call.
        </p>
        <div className="flex gap-2">
          <Button href="/patient/dashboard">Go to dashboard</Button>
          <Button variant="secondary" href="/patient/dio">
            Talk to Dio
          </Button>
        </div>
      </div>
    );

  const confirm = () => {
    if (hour === null) return;
    const when = setMinutes(setHours(day, hour), 0).toISOString();
    bookConsultation(doctor.id, when, doctor.fee, caseId);
    setBooked(true);
  };

  return (
    <>
      <Card className="p-4 mb-4 flex items-center gap-3">
        <span className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1D4ED8] to-[#4F46E5] text-white font-bold flex items-center justify-center">
          {doctor.name.replace("Dr. ", "").charAt(0)}
        </span>
        <div>
          <p className="font-bold text-brand-navy text-sm">{doctor.name}</p>
          <p className="text-xs text-text-muted">
            {doctor.specialty} · {naira(doctor.fee)} per session
          </p>
        </div>
      </Card>

      <h2 className="font-bold text-brand-navy text-sm mb-2">Pick a day</h2>
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        {days.map((d) => {
          const active = d.getTime() === day.getTime();
          return (
            <button
              key={d.toISOString()}
              onClick={() => {
                setDay(d);
                setHour(null);
              }}
              className={`shrink-0 w-16 py-2.5 rounded-xl border text-center transition-colors ${
                active
                  ? "bg-brand-teal border-brand-teal text-white"
                  : "bg-white border-surface-border text-text-secondary hover:border-brand-teal"
              }`}
            >
              <span className="block text-xs font-medium">
                {format(d, "EEE")}
              </span>
              <span className="block text-lg font-bold">{format(d, "d")}</span>
            </button>
          );
        })}
      </div>

      <h2 className="font-bold text-brand-navy text-sm mb-2">Pick a time</h2>
      <div className="grid grid-cols-4 gap-2 mb-6">
        {SLOT_HOURS.map((h) => (
          <button
            key={h}
            onClick={() => setHour(h)}
            className={`py-2.5 rounded-xl border text-sm font-semibold transition-colors ${
              hour === h
                ? "bg-brand-teal border-brand-teal text-white"
                : "bg-white border-surface-border text-text-secondary hover:border-brand-teal"
            }`}
          >
            {format(setHours(new Date(), h), "h a")}
          </button>
        ))}
      </div>

      <Button onClick={confirm} disabled={hour === null} className="w-full">
        <CalendarCheck size={18} />
        Confirm booking · {naira(doctor.fee)}
      </Button>
      <p className="text-xs text-text-muted text-center mt-3">
        Payment is collected securely via Paystack at confirmation (demo mode:
        payment simulated).
      </p>
    </>
  );
}

export default function BookingPage() {
  return (
    <Shell role="patient" title="Book consultation">
      <Suspense>
        <Booking />
      </Suspense>
    </Shell>
  );
}
