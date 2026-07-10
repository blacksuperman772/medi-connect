"use client";

import { useState } from "react";
import { format, formatDistanceToNow } from "date-fns";
import { MessageSquare, Phone, Star, Wallet, Clock } from "lucide-react";
import Shell from "@/components/Shell";
import { Badge, Button, Card, EmptyState } from "@/components/ui";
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
    <Shell role="nurse" title="Nurse dashboard">
      <section className="rounded-2xl bg-gradient-to-br from-[#0891B2] to-[#0D9488] text-white p-6 mb-6">
        <h2 className="text-lg font-bold">Welcome, {state.currentUser?.fullName}</h2>
        <p className="text-white/85 text-sm mt-1">You&apos;re visible to patients for nurse chat and follow-up care.</p>
      </section>

      <div className="grid grid-cols-3 gap-2 mb-6">
        {[{ icon: MessageSquare, n: waiting.length, label: "Waiting" }, { icon: Wallet, n: naira(earnings), label: "Earnings" }, { icon: Star, n: "4.9", label: "Rating" }].map((s) => (
          <Card key={s.label} className="p-4 text-center">
            <s.icon className="mx-auto text-cyan-700 mb-1" size={18} />
            <p className="text-lg font-bold text-brand-navy">{s.n}</p>
            <p className="text-xs text-text-muted">{s.label}</p>
          </Card>
        ))}
      </div>

      {active ? (
        <Card className="p-5 mb-6 border-brand-teal/40 bg-surface-light">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
            <div>
              <p className="text-sm font-semibold text-brand-teal uppercase tracking-wide">Active session</p>
              <p className="text-base font-bold text-brand-navy">{active.patientName} · {active.topic}</p>
            </div>
            <Badge tone="green">In progress</Badge>
          </div>
          <p className="text-xs text-text-secondary mb-4 flex items-center gap-1"><Clock size={14} /> Started {format(new Date(active.startedAt as string), "d MMM, h:mm a")}</p>
          <div className="flex gap-2">
            <Button variant="secondary" className="flex-1"><Phone size={16} /> Call patient</Button>
            <Button onClick={() => end(active.id)} className="flex-1">End session</Button>
          </div>
        </Card>
      ) : (
        <div className="mb-6">
          <h2 className="font-bold text-brand-navy mb-3">Waiting for you</h2>
          {waiting.length === 0 ? (
            <EmptyState title="No waiting patients" message="New nurse chat requests will appear here." />
          ) : (
            <div className="space-y-3">
              {waiting.map((s) => (
                <Card key={s.id} className="p-4 flex items-center justify-between gap-3 flex-wrap">
                  <div>
                    <p className="font-semibold text-brand-navy text-sm">{s.patientName}</p>
                    <p className="text-xs text-text-secondary">{s.topic}</p>
                    <p className="text-[11px] text-text-muted mt-1">Requested {formatDistanceToNow(new Date(s.startedAt as string))} ago</p>
                  </div>
                  <Button onClick={() => accept(s.id)} className="!min-h-[38px] text-sm"><MessageSquare size={15} /> Accept</Button>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      <h2 className="font-bold text-brand-navy mb-3">Recent sessions</h2>
      <div className="space-y-3">
        {completed.length === 0 && <p className="text-xs text-text-muted">No completed sessions yet.</p>}
        {completed.map((s) => (
          <Card key={s.id} className="p-4 flex items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-brand-navy text-sm">{s.patientName} · {s.topic}</p>
              <p className="text-xs text-text-secondary">{s.minutes} min · {naira(s.billed ?? 0)}</p>
            </div>
            <Badge tone="teal">Paid</Badge>
          </Card>
        ))}
      </div>
    </Shell>
  );
}
