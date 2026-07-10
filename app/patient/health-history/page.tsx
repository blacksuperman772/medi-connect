"use client";

import { useMemo } from "react";
import { format } from "date-fns";
import Shell from "@/components/Shell";
import { Badge, Button, Card, EmptyState } from "@/components/ui";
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
        dot: "bg-brand-teal",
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
        dot: "bg-blue-500",
        kind: "Consultation",
        title: doctorById(c.doctorId)?.name ?? "Doctor",
        detail: `${format(new Date(c.scheduledAt), "d MMM, h:mm a")} · ${naira(c.fee)} · ${c.status}`,
      });
    for (const o of state.orders)
      list.push({
        id: "order-" + o.id,
        at: o.createdAt,
        dot: "bg-emerald-500",
        kind: "Pharmacy order",
        title: pharmacyById(o.pharmacyId)?.name ?? "Pharmacy",
        detail: `${o.items.map((i) => i.name).join(", ")} · ${naira(o.total)} · ${o.status}`,
      });
    return list.sort((a, b) => b.at.localeCompare(a.at));
  }, [state.cases, state.consultations, state.orders]);

  const activeMeds = state.reminders.filter((r) => r.status === "active").length;

  return (
    <Shell role="patient" title="Health history">
      <div className="grid grid-cols-3 gap-2 mb-6">
        {[
          { n: state.consultations.length, label: "Consultations" },
          { n: state.cases.length, label: "Dio cases" },
          { n: activeMeds, label: "Active meds" },
        ].map((s) => (
          <Card key={s.label} className="p-4 text-center">
            <p className="text-2xl font-bold text-brand-teal">{s.n}</p>
            <p className="text-xs text-text-muted mt-0.5">{s.label}</p>
          </Card>
        ))}
      </div>

      {events.length === 0 ? (
        <EmptyState
          title="No history yet"
          message="Your care journey — Dio conversations, consultations and orders — will appear here as one timeline."
          action={<Button href="/patient/dio">Start with Dio</Button>}
        />
      ) : (
        <div className="relative pl-6">
          <div className="absolute left-[9px] top-2 bottom-2 w-px bg-surface-border" />
          <div className="space-y-4">
            {events.map((e) => (
              <div key={e.id} className="relative">
                <span
                  className={`absolute -left-6 top-1.5 w-[18px] h-[18px] rounded-full border-4 border-white ${e.dot}`}
                />
                <Card className="p-4">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <p className="font-semibold text-brand-navy text-sm">
                      {e.title}
                    </p>
                    <Badge tone="gray">{e.kind}</Badge>
                  </div>
                  <p className="text-xs text-text-secondary mt-1">{e.detail}</p>
                  <p className="text-[11px] text-text-muted mt-1.5">
                    {format(new Date(e.at), "EEE d MMM yyyy, h:mm a")}
                  </p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      )}
    </Shell>
  );
}
