"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MessageCircleHeart,
  Stethoscope,
  Pill,
  HeartPulse,
  FileText,
  ArrowRight,
  X,
  Check,
} from "lucide-react";
import { format } from "date-fns";
import Shell, { PageHead } from "@/components/Shell";
import { Badge, Button, EYEBROW, EmptyState, SectionHead } from "@/components/ui";
import { getCheckin, useApp } from "@/lib/store";
import { doctorById } from "@/lib/demo-data";
import { naira } from "@/lib/types";

const MODULES = [
  {
    href: "/patient/dio",
    label: "Talk to Dio",
    icon: MessageCircleHeart,
    desc: "Describe a symptom and get a next step.",
  },
  {
    href: "/patient/doctors",
    label: "See a doctor",
    icon: Stethoscope,
    desc: "Verified doctors, over video.",
  },
  {
    href: "/patient/pharmacies",
    label: "Order medication",
    icon: Pill,
    desc: "Genuine stock, delivered.",
  },
  {
    href: "/patient/nurses",
    label: "Chat with a nurse",
    icon: HeartPulse,
    desc: "Everyday care support.",
  },
  // Not in the mobile bottom bar (no room for a sixth), so it needs a home here.
  {
    href: "/patient/prescriptions",
    label: "Prescriptions",
    icon: FileText,
    desc: "What your doctors prescribed.",
  },
];

export default function PatientDashboard() {
  const router = useRouter();
  const state = useApp();
  const user = state.currentUser;
  const checkin = getCheckin(state);
  const activeReminders = state.reminders.filter((r) => r.status === "active");
  const upcoming = state.consultations.filter(
    (c) => c.status === "confirmed" || c.status === "in_progress"
  );

  const firstName = user?.fullName.split(" ")[0] ?? "there";
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const openCheckin = () =>
    router.push(checkin?.caseId ? `/patient/dio?case=${checkin.caseId}` : "/patient/dio");

  return (
    <Shell role="patient">
      <PageHead
        eyebrow={greeting}
        title={`${firstName}.`}
        lead="Everything in one place — your conversations with Dio, your doctors, and whatever is on its way to your door."
      >
        <Button href="/patient/dio" variant="accent">
          Talk to Dio <ArrowRight size={16} strokeWidth={1.8} />
        </Button>
      </PageHead>

      {checkin && (
        <section className="mb-12 border-l-2 border-green-dark pl-5 sm:pl-7">
          <p className={EYEBROW}>Dio checked in</p>
          <p className="mt-3 max-w-[52ch] text-[16px] italic leading-[1.75] text-ink-soft">
            {checkin.message}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button size="sm" onClick={openCheckin}>
              Reply
            </Button>
            <Button size="sm" variant="ghost" onClick={state.dismissCheckin}>
              <X size={14} strokeWidth={1.8} /> Dismiss
            </Button>
          </div>
        </section>
      )}

      {activeReminders.length > 0 && (
        <section className="mb-12">
          <SectionHead eyebrow="On your schedule" title="Medication reminders" />
          <div className="border-t border-hair">
            {activeReminders.slice(0, 4).map((r) => (
              <div
                key={r.id}
                className="flex flex-wrap items-center justify-between gap-4 border-b border-hair py-4"
              >
                <div>
                  <p className="text-[14.5px] font-semibold text-ink">
                    {r.medicationName} {r.dosage}
                  </p>
                  <p className="mt-1 text-[12.5px] text-ink-mute">
                    {r.frequencyLabel} · next {format(new Date(r.nextAt), "h:mm a")}
                    {r.lastTakenAt &&
                      ` · last taken ${format(new Date(r.lastTakenAt), "h:mm a")}`}
                  </p>
                </div>
                <Button size="sm" variant="secondary" onClick={() => state.logDose(r.id)}>
                  <Check size={14} strokeWidth={1.8} /> Taken
                </Button>
              </div>
            ))}
          </div>
        </section>
      )}

      {state.prescriptions.length > 0 && (
        <section className="mb-12">
          <SectionHead
            eyebrow="From your doctors"
            title="Prescriptions"
            action={
              <Link
                href="/patient/prescriptions"
                className="text-[13px] font-semibold text-blue hover:underline"
              >
                View all
              </Link>
            }
          />
          <div className="border-t border-hair">
            {state.prescriptions.slice(0, 3).map((p) => (
              <Link
                key={p.id}
                href="/patient/prescriptions"
                className="flex flex-wrap items-center justify-between gap-4 border-b border-hair py-4 transition-colors duration-300 hover:bg-canvas"
              >
                <div>
                  <p className="text-[14.5px] font-semibold text-ink">{p.diagnosis}</p>
                  <p className="mt-1 text-[12.5px] text-ink-mute">
                    {p.doctorName} · {p.items.map((i) => i.name).join(", ")}
                  </p>
                </div>
                <Badge tone={p.dispensed ? "gray" : "green"}>
                  {p.dispensed ? "Dispensed" : "Ready to order"}
                </Badge>
              </Link>
            ))}
          </div>
        </section>
      )}

      {upcoming.length > 0 && (
        <section className="mb-12">
          <SectionHead eyebrow="Booked" title="Upcoming consultations" />
          <div className="border-t border-hair">
            {upcoming.map((c) => {
              const doc = doctorById(c.doctorId);
              return (
                <div
                  key={c.id}
                  className="flex flex-wrap items-center justify-between gap-4 border-b border-hair py-4"
                >
                  <div>
                    <p className="text-[14.5px] font-semibold text-ink">
                      {doc?.name} · {doc?.specialty}
                    </p>
                    <p className="mt-1 text-[12.5px] text-ink-mute">
                      {format(new Date(c.scheduledAt), "EEE d MMM, h:mm a")} · {naira(c.fee)}
                    </p>
                  </div>
                  <Badge tone="blue">Confirmed</Badge>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="mb-12">
        <SectionHead eyebrow="Where to start" title="What do you need?" />
        <div className="grid gap-px bg-hair sm:grid-cols-2">
          {MODULES.map(({ href, label, icon: Icon, desc }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-start gap-5 bg-white p-6 transition-colors duration-300 hover:bg-canvas sm:p-7"
            >
              <Icon size={22} strokeWidth={1.3} className="mt-0.5 shrink-0 text-blue" aria-hidden />
              <span className="flex-1">
                <span className="block text-[15px] font-bold tracking-tightest text-ink">
                  {label}
                </span>
                <span className="mt-1.5 block text-[13px] leading-[1.6] text-ink-soft">
                  {desc}
                </span>
              </span>
              <ArrowRight
                size={16}
                strokeWidth={1.5}
                aria-hidden
                className="mt-1 shrink-0 text-ink-mute transition-transform duration-300 ease-expo group-hover:translate-x-1 group-hover:text-ink"
              />
            </Link>
          ))}
        </div>
      </section>

      <section>
        <SectionHead
          eyebrow="Your record"
          title="Health history"
          action={
            <Link
              href="/patient/health-history"
              className="text-[13px] font-semibold text-blue hover:underline"
            >
              Open history
            </Link>
          }
        />
        {state.cases.length + state.consultations.length + state.orders.length === 0 ? (
          <EmptyState
            title="Nothing recorded yet"
            message="Once you talk to Dio, see a doctor or place an order, it all collects here — and every doctor you see after that starts with the full picture."
            action={<Button href="/patient/dio">Start with Dio</Button>}
          />
        ) : (
          <div className="grid grid-cols-3 gap-6 sm:gap-10">
            {[
              { n: state.cases.length, label: "Dio cases" },
              { n: state.consultations.length, label: "Consultations" },
              { n: state.orders.length, label: "Orders" },
            ].map((s) => (
              <div key={s.label} className="border-t border-hair pt-4">
                <p className="text-[clamp(1.5rem,4vw,2rem)] font-extrabold leading-none tracking-tightest text-blue">
                  {s.n}
                </p>
                <p className="mt-2 text-[12px] uppercase tracking-[0.14em] text-ink-mute">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </Shell>
  );
}
