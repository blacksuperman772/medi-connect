"use client";

import { Suspense, useMemo, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { addDays, format, setHours, setMinutes, startOfDay } from "date-fns";
import { CalendarCheck, CheckCircle2 } from "lucide-react";
import Shell, { PageHead } from "@/components/Shell";
import { Button, EYEBROW, EmptyState } from "@/components/ui";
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
      <div className="mx-auto max-w-[460px] py-16">
        <CheckCircle2 className="text-green-dark" strokeWidth={1.3} size={32} />
        <h2
          className="mt-5 font-extrabold leading-[1.08] tracking-tightest text-ink"
          style={{ fontSize: "clamp(1.6rem, 3.6vw, 2.1rem)" }}
        >
          Consultation booked.
        </h2>
        <p className="mt-4 text-[14.5px] leading-[1.75] text-ink-soft">
          {doctor.name} will see you on{" "}
          {format(setMinutes(setHours(day, hour!), 0), "EEEE d MMMM 'at' h:mm a")}.
          You&apos;ll get a reminder before your call.
        </p>
        <div className="mt-9 flex flex-col gap-3 border-t border-hair pt-7 sm:flex-row">
          <Button href="/patient/dashboard" className="flex-1">
            Go to dashboard
          </Button>
          <Button variant="secondary" href="/patient/dio" className="flex-1">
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
      <div className="mb-10 border-b border-hair pb-5">
        <p className="text-[15px] font-bold tracking-tightest text-ink">
          {doctor.name}
        </p>
        <p className="mt-1 text-[12.5px] text-ink-mute">
          {doctor.specialty} · {naira(doctor.fee)} per session
        </p>
      </div>

      <p className={EYEBROW}>Pick a day</p>
      <div className="mb-10 mt-4 flex gap-2 overflow-x-auto pb-2">
        {days.map((d) => {
          const active = d.getTime() === day.getTime();
          return (
            <button
              key={d.toISOString()}
              onClick={() => {
                setDay(d);
                setHour(null);
              }}
              aria-pressed={active}
              className={`w-16 shrink-0 border py-3 text-center transition-colors duration-200 ${
                active
                  ? "border-ink bg-ink text-white"
                  : "border-hair text-ink-soft hover:border-ink/40 hover:text-ink"
              }`}
            >
              <span className="block text-[11px] font-medium uppercase tracking-[0.1em]">
                {format(d, "EEE")}
              </span>
              <span className="mt-0.5 block text-[17px] font-bold tracking-tightest">
                {format(d, "d")}
              </span>
            </button>
          );
        })}
      </div>

      <p className={EYEBROW}>Pick a time</p>
      <div className="mb-11 mt-4 grid grid-cols-4 gap-2">
        {SLOT_HOURS.map((h) => (
          <button
            key={h}
            onClick={() => setHour(h)}
            aria-pressed={hour === h}
            className={`min-h-[44px] border text-[13px] font-semibold transition-colors duration-200 ${
              hour === h
                ? "border-ink bg-ink text-white"
                : "border-hair text-ink-soft hover:border-ink/40 hover:text-ink"
            }`}
          >
            {format(setHours(new Date(), h), "h a")}
          </button>
        ))}
      </div>

      <Button onClick={confirm} variant="accent" disabled={hour === null} className="w-full">
        <CalendarCheck size={16} strokeWidth={1.8} />
        Confirm booking · {naira(doctor.fee)}
      </Button>
      <p className={`${EYEBROW} mt-4 text-center`}>
        Demo mode — Paystack payment simulated
      </p>
    </>
  );
}

export default function BookingPage() {
  return (
    <Shell role="patient">
      <PageHead eyebrow="Appointment" title="Book a consultation." />
      <div className="mx-auto max-w-[560px]">
        <Suspense>
          <Booking />
        </Suspense>
      </div>
    </Shell>
  );
}
