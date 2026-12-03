"use client";

import { useState } from "react";
import { format, formatDistanceToNow } from "date-fns";
import { MessageSquare, Phone, Clock } from "lucide-react";
import Shell, { PageHead } from "@/components/Shell";
import { Badge, Button, Card, EYEBROW, EmptyState, SectionHead } from "@/components/ui";
import { useApp } from "@/lib/store";
import { naira } from "@/lib/types";

type SessionStatus = "waiting" | "active" | "ended";

interface NurseSession {
  id: string;
  patientName: string;
  topic: string;
  status: SessionStatus;
  startedAt?: string;
  minutes?: number;
  billed?: number;
}

const INITIAL: NurseSession[] = [
  { id: "n1", patientName: "Chidi E.", topic: "Wound care guidance", status: "waiting", startedAt: new Date(Date.now() - 1000 * 60 * 2).toISOString() },
  { id: "n2", patientName: "Fatima A.", topic: "Postnatal follow-up", status: "active", startedAt: new Date(Date.now() - 1000 * 60 * 18).toISOString(), minutes: 18, billed: 5400 },
  { id: "n3", patientName: "Emeka O.", topic: "Blood pressure check-in", status: "ended", startedAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(), minutes: 12, billed: 3600 },
];

export default function NurseDashboard() {
  const state = useApp();
  const [sessions, setSessions] = useState<NurseSession[]>(INITIAL);
  const [activeId, setActiveId] = useState<string | null>(sessions.find((s) => s.status === "active")?.id ?? null);

  const accept = (id: string) => {
    setSessions((s) => s.map((x) => x.id === id ? { ...x, status: "active", startedAt: new Date().toISOString(), minutes: 0, billed: 0 } : x));
    setActiveId(id);
  };
  const end = (id: string) => {
    setSessions((s) => {
      const target = s.find((x) => x.id === id);
      if (!target || !target.startedAt) return s;
      const minutes = Math.max(1, Math.round((Date.now() - new Date(target.startedAt).getTime()) / 60000));
      const billed = minutes * 300;
      state.addNotification("Session complete", `${target.patientName} session billed ${naira(billed)}.`, "/nurse/dashboard");
      return s.map((x) => x.id === id ? { ...x, status: "ended" as SessionStatus, minutes, billed } : x);
    });
    setActiveId(null);
  };

  const waiting = sessions.filter((s) => s.status === "waiting");
  const active = sessions.find((s) => s.id === activeId && s.status === "active");
  const completed = sessions.filter((s) => s.status === "ended");
  const earnings = completed.reduce((sum, s) => sum + (s.billed ?? 0), 0);

  return (
    <Shell role="nurse">
      <PageHead
        eyebrow="On shift"
        title={state.currentUser?.fullName ?? "Nurse"}
        lead="You are visible to patients for nurse chat and follow-up care. Sessions are billed by the minute, from the moment you accept."
      />
      <div className="mb-12 grid grid-cols-3 gap-6 sm:gap-10">
        {[
          { n: waiting.length, label: "Waiting" },
          { n: naira(earnings), label: "Earnings" },
          { n: "4.9", label: "Rating" },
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


      {active ? (
        <section className="mb-12 border-l-2 border-green-dark pl-5 sm:pl-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className={EYEBROW}>Active session</p>
              <p className="mt-2 text-[17px] font-bold tracking-tightest text-ink">{active.patientName} · {active.topic}</p>
            </div>
            <Badge tone="green">In progress</Badge>
          </div>
          <p className="mb-6 flex items-center gap-1.5 text-[12.5px] text-ink-mute"><Clock size={13} strokeWidth={1.6} /> Started {format(new Date(active.startedAt as string), "d MMM, h:mm a")}</p>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary"><Phone size={15} strokeWidth={1.7} /> Call patient</Button>
            <Button variant="accent" onClick={() => end(active.id)}>End session</Button>
          </div>
        </section>
      ) : (
        <div className="mb-12">
          <SectionHead eyebrow="Requests" title="Waiting for you" />
          {waiting.length === 0 ? (
            <EmptyState title="No waiting patients" message="New nurse chat requests will appear here." />
          ) : (
            <div className="space-y-3">
              {waiting.map((s) => (
                <Card key={s.id} className="flex flex-wrap items-center justify-between gap-3 p-5">
                  <div>
                    <p className="text-[14.5px] font-semibold text-ink">{s.patientName}</p>
                    <p className="mt-1 text-[13px] text-ink-soft">{s.topic}</p>
                    <p className="mt-1.5 text-[12px] text-ink-mute">Requested {formatDistanceToNow(new Date(s.startedAt as string))} ago</p>
                  </div>
                  <Button size="sm" onClick={() => accept(s.id)}><MessageSquare size={14} strokeWidth={1.8} /> Accept</Button>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      <SectionHead eyebrow="History" title="Recent sessions" />
      <div className="space-y-3">
        {completed.length === 0 && <p className="text-[13px] text-ink-mute">No completed sessions yet.</p>}
        {completed.map((s) => (
          <Card key={s.id} className="flex flex-wrap items-center justify-between gap-3 p-5">
            <div>
              <p className="text-[14.5px] font-semibold text-ink">{s.patientName} · {s.topic}</p>
              <p className="mt-1 text-[12.5px] text-ink-mute">{s.minutes} min · {naira(s.billed ?? 0)}</p>
            </div>
            <Badge tone="green">Paid</Badge>
          </Card>
        ))}
      </div>
    </Shell>
  );
}
