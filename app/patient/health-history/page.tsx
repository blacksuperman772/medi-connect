"use client";

import { useMemo } from "react";
import { format } from "date-fns";
import Shell, { PageHead } from "@/components/Shell";
import { Badge, Button, EmptyState } from "@/components/ui";
import { doctorById, pharmacyById } from "@/lib/demo-data";
import { useApp } from "@/lib/store";
import { naira } from "@/lib/types";

type Event = {
  id: string;
  at: string;
  dot: string;
  kind: string;
  title: string;
  detail: string;
};

export default function HealthHistoryPage() {
  const state = useApp();

  const events = useMemo<Event[]>(() => {
    const list: Event[] = [];
    for (const c of state.cases)
      list.push({
        id: "case-" + c.id,
        at: c.createdAt,
        dot: "bg-green-dark",
        kind: c.type === "adherence" ? "Dio adherence" : "Dio case",
        title: c.chiefComplaint || (c.type === "adherence" ? "Medication follow-up" : "Symptom check"),
        detail: [
          c.bucket && `Bucket ${c.bucket}`,
          c.triageLevel && `${c.triageLevel} triage`,
          c.specialtyRequired && `→ ${c.specialtyRequired}`,
          c.otcRecommendation && `OTC: ${c.otcRecommendation}`,
        ]
          .filter(Boolean)
          .join(" · ") || "In conversation",
      });
    for (const c of state.consultations)
      list.push({
        id: "cons-" + c.id,
        at: c.createdAt,
        dot: "bg-blue",
        kind: "Consultation",
        title: doctorById(c.doctorId)?.name ?? "Doctor",
        detail: `${format(new Date(c.scheduledAt), "d MMM, h:mm a")} · ${naira(c.fee)} · ${c.status}`,
      });
    for (const p of state.prescriptions)
      list.push({
        id: "rx-" + p.id,
        at: p.createdAt,
        dot: "bg-blue",
        kind: "Prescription",
        title: p.diagnosis,
        detail: `${p.doctorName} · ${p.items.map((i) => `${i.name} ${i.dosage}`.trim()).join(", ")}`,
      });
    for (const o of state.orders)
      list.push({
        id: "order-" + o.id,
        at: o.createdAt,
        dot: "bg-ink",
        kind: "Pharmacy order",
        title: pharmacyById(o.pharmacyId)?.name ?? "Pharmacy",
        detail: `${o.items.map((i) => i.name).join(", ")} · ${naira(o.total)} · ${o.status}`,
      });
    return list.sort((a, b) => b.at.localeCompare(a.at));
  }, [state.cases, state.consultations, state.orders, state.prescriptions]);

  const activeMeds = state.reminders.filter((r) => r.status === "active").length;

  return (
    <Shell role="patient">
      <PageHead
        eyebrow="Your record"
        title="Health history."
        lead="One timeline — every Dio conversation, consultation and order. This is what a new doctor sees instead of asking you to start from scratch."
      />
      <div className="mb-12 grid grid-cols-3 gap-6 sm:gap-10">
        {[
          { n: state.consultations.length, label: "Consultations" },
          { n: state.prescriptions.length, label: "Prescriptions" },
          { n: activeMeds, label: "Active meds" },
        ].map((s) => (
          <div key={s.label} className="border-t border-hair pt-4">
            <p className="text-[clamp(1.4rem,3.6vw,1.9rem)] font-extrabold leading-none tracking-tightest text-blue">
              {s.n}
            </p>
            <p className="mt-2 text-[12px] uppercase tracking-[0.14em] text-ink-mute">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {events.length === 0 ? (
        <EmptyState
          title="No history yet"
          message="Your care journey — Dio conversations, consultations and orders — will appear here as one timeline."
          action={<Button href="/patient/dio">Start with Dio</Button>}
        />
      ) : (
        <div className="relative pl-7">
          <div className="absolute bottom-3 left-[3px] top-3 w-px bg-hair" />
          {events.map((e) => (
            <div key={e.id} className="relative border-b border-hair py-5 last:border-0">
              <span
                className={`absolute -left-7 top-[26px] h-[7px] w-[7px] ${e.dot}`}
                aria-hidden
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[14.5px] font-semibold text-ink">{e.title}</p>
                <Badge tone="gray">{e.kind}</Badge>
              </div>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-ink-soft">{e.detail}</p>
              <p className="mt-2 text-[11.5px] uppercase tracking-[0.12em] text-ink-mute">
                {format(new Date(e.at), "EEE d MMM yyyy, h:mm a")}
              </p>
            </div>
          ))}
        </div>
      )}
    </Shell>
  );
}
