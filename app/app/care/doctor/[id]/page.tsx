"use client";

import { Suspense, useMemo, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { addDays, format, setHours, setMinutes, startOfDay } from "date-fns";
import { BadgeCheck, Star, CheckCircle2 } from "lucide-react";
import Screen from "@/components/ios/Screen";
import { Group, Row } from "@/components/ios/List";
import { Button, Sheet } from "@/components/ios/controls";
import { doctorById } from "@/lib/demo-data";
import { useApp } from "@/lib/store";
import { naira } from "@/lib/types";

const SLOT_HOURS = [9, 10, 11, 12, 14, 15, 16, 17];

function Profile() {
  const { id } = useParams<{ id: string }>();
  const params = useSearchParams();
  const router = useRouter();
  const caseId = params.get("caseId") ?? undefined;
  const doctor = doctorById(id);
  const bookConsultation = useApp((s) => s.bookConsultation);

  const [booking, setBooking] = useState(false);
  const [booked, setBooked] = useState(false);
  const days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(startOfDay(new Date()), i + 1)),
    []
  );
  const [day, setDay] = useState(days[0]);
  const [hour, setHour] = useState<number | null>(null);

  if (!doctor)
    return (
      <Group>
        <Row last title="Doctor not found" href="/app/care" subtitle="Back to care" />
      </Group>
    );

  const confirm = () => {
    if (hour === null) return;
    bookConsultation(
      doctor.id,
      setMinutes(setHours(day, hour), 0).toISOString(),
      doctor.fee,
      caseId
    );
    setBooking(false);
    setBooked(true);
  };

  if (booked)
    return (
      <div className="px-[var(--margin)] pt-10 text-center">
        <CheckCircle2
          size={54}
          strokeWidth={1.5}
          className="mx-auto text-[var(--tint)]"
          aria-hidden
        />
        <h2 className="t-title2 mt-5">Consultation booked</h2>
        <p className="t-body mt-2 text-[var(--label-secondary)]">
          {doctor.name} will see you on{" "}
          {format(setMinutes(setHours(day, hour!), 0), "EEEE d MMMM 'at' h:mm a")}.
        </p>
        <div className="mt-8 space-y-2.5">
          <Button variant="filled" className="w-full" onClick={() => router.push("/app")}>
            Done
          </Button>
          <Button variant="plain" className="w-full" href="/app/dio">
            Tell Dio about it
          </Button>
        </div>
      </div>
    );

  return (
    <>
      <div className="px-[var(--margin)] pt-1">
        <div className="flex items-center gap-3.5">
          <span
            className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-full t-title1"
            style={{ background: "var(--tint)", color: "var(--on-tint)" }}
            aria-hidden
          >
            {doctor.name.replace("Dr. ", "").charAt(0)}
          </span>
          <div className="min-w-0">
            <h1 className="t-title2 flex items-center gap-1.5">
              {doctor.name}
              <BadgeCheck
                size={17}
                strokeWidth={2.4}
                aria-label="Licence verified"
                className="shrink-0 text-[var(--tint)]"
              />
            </h1>
            <p className="t-subhead text-[var(--tint)]">{doctor.specialty}</p>
            <p className="t-footnote mt-[2px] flex items-center gap-1.5 text-[var(--label-secondary)]">
              <Star size={11} fill="currentColor" className="text-[#ff9500]" aria-hidden />
              {doctor.rating} · {doctor.totalConsultations.toLocaleString()} consultations
            </p>
          </div>
        </div>
      </div>

      <Group>
        <Row last>
          <span className="block py-[2px] t-subhead text-[var(--label-secondary)]">
            {doctor.bio}
          </span>
        </Row>
      </Group>

      <Group header="Details">
        <Row title="Practice" value={doctor.hospital} />
        <Row title="City" value={doctor.city} />
        <Row title="Experience" value={`${doctor.yearsExperience} years`} />
        <Row title="Languages" value={doctor.languages.join(", ")} />
        <Row last title="Qualifications" value={doctor.qualifications.join(" · ")} />
      </Group>

      <Group footer="Booking through MediConnect keeps your history with Dio — off-platform visits can't be followed up or protected.">
        <Row last title="Video consultation" value={naira(doctor.fee)} />
      </Group>

      <div className="mt-[22px]" style={{ marginInline: "var(--margin)" }}>
        <Button variant="filled" className="w-full" onClick={() => setBooking(true)}>
          Book consultation
        </Button>
      </div>

      <Sheet
        open={booking}
        onClose={() => setBooking(false)}
        title="Book"
        done={{ label: "Confirm", onPress: confirm, disabled: hour === null }}
      >
        <div className="px-[var(--margin)] pb-6">
          <h3 className="t-section mb-2 mt-5">Day</h3>
          <div className="scroller flex gap-2 overflow-x-auto pb-1">
            {days.map((d) => {
              const on = d.getTime() === day.getTime();
              return (
                <button
                  key={d.toISOString()}
                  onClick={() => {
                    setDay(d);
                    setHour(null);
                  }}
                  aria-pressed={on}
                  className="shrink-0 py-2 text-center transition-colors"
                  style={{
                    width: 58,
                    borderRadius: 10,
                    background: on ? "var(--tint)" : "var(--sys-bg-tertiary)",
                    color: on ? "var(--on-tint)" : "var(--label)",
                  }}
                >
                  <span className="block t-caption2">{format(d, "EEE")}</span>
                  <span className="block t-headline">{format(d, "d")}</span>
                </button>
              );
            })}
          </div>

          <h3 className="t-section mb-2 mt-6">Time</h3>
          <div className="grid grid-cols-4 gap-2">
            {SLOT_HOURS.map((h) => {
              const on = hour === h;
              return (
                <button
                  key={h}
                  onClick={() => setHour(h)}
                  aria-pressed={on}
                  className="transition-colors"
                  style={{
                    minHeight: 44,
                    borderRadius: 10,
                    background: on ? "var(--tint)" : "var(--sys-bg-tertiary)",
                    color: on ? "var(--on-tint)" : "var(--label)",
                    fontSize: 15,
                    fontWeight: on ? 600 : 400,
                  }}
                >
                  {format(setHours(new Date(), h), "h a")}
                </button>
              );
            })}
          </div>

          <p className="t-footnote mt-6 text-[var(--label-secondary)]">
            {naira(doctor.fee)} is collected via Paystack at confirmation. Demo
            mode — the payment is simulated.
          </p>
        </div>
      </Sheet>
    </>
  );
}

export default function DoctorScreen() {
  return (
    <Screen title="Doctor" largeTitle={false} back backLabel="Care">
      <Suspense fallback={<div className="h-40" />}>
        <Profile />
      </Suspense>
    </Screen>
  );
}
