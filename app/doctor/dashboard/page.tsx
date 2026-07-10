"use client";

import { useState } from "react";
import { format } from "date-fns";
import {
  CalendarClock,
  CheckCircle2,
  FileText,
  Plus,
  Video,
  Wallet,
  X,
} from "lucide-react";
import Shell from "@/components/Shell";
import { Badge, Button, Card, EmptyState, Input } from "@/components/ui";
import { useApp } from "@/lib/store";
import { naira, PrescriptionItem } from "@/lib/types";

function PrescriptionBuilder({ onClose }: { onClose: () => void }) {
  const state = useApp();
  const [diagnosis, setDiagnosis] = useState("");
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState<PrescriptionItem[]>([
    { name: "", dosage: "", frequency: "", duration: "", quantity: 1 },
  ]);
  const [done, setDone] = useState(false);

  const update = (i: number, key: keyof PrescriptionItem, value: string) =>
    setItems((prev) =>
      prev.map((it, idx) =>
        idx === i ? { ...it, [key]: key === "quantity" ? Number(value) || 1 : value } : it
      )
    );

  const issue = () => {
    const valid = items.filter((i) => i.name.trim());
    if (!diagnosis.trim() || valid.length === 0) return;
    state.issuePrescription(
      state.currentUser?.fullName ?? "Doctor",
      diagnosis.trim(),
      notes.trim(),
      valid
    );
    setDone(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <Card className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-b-none sm:rounded-2xl">
        <div className="flex items-center justify-between p-4 border-b border-surface-border sticky top-0 bg-white">
          <h2 className="font-bold text-brand-navy flex items-center gap-2">
            <FileText size={18} className="text-brand-teal" /> Write prescription
          </h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-surface-light">
            <X size={18} />
          </button>
        </div>

        {done ? (
          <div className="p-8 text-center">
            <CheckCircle2 className="text-brand-green mx-auto mb-3" size={44} />
            <p className="font-bold text-brand-navy mb-1">Prescription issued</p>
            <p className="text-sm text-text-secondary mb-5">
              The patient has been notified and can now order the prescribed
              medication from a verified pharmacy.
            </p>
            <Button onClick={onClose}>Done</Button>
          </div>
        ) : (
          <div className="p-4 space-y-4">
            <Input label="Diagnosis" value={diagnosis} onChange={setDiagnosis} placeholder="e.g. Bacterial throat infection" />
            <Input label="Notes for patient" value={notes} onChange={setNotes} placeholder="e.g. Complete the full course" />
            <div>
              <p className="text-sm font-medium text-text-primary mb-2">Medications</p>
              <div className="space-y-3">
                {items.map((it, i) => (
                  <div key={i} className="grid grid-cols-2 gap-2 bg-surface-light rounded-xl p-3">
                    <input
                      value={it.name}
                      onChange={(e) => update(i, "name", e.target.value)}
                      placeholder="Medication (e.g. Amoxicillin)"
                      className="col-span-2 border border-surface-border rounded-lg px-3 py-2 text-[16px] outline-none focus:border-brand-teal"
                    />
                    <input value={it.dosage} onChange={(e) => update(i, "dosage", e.target.value)} placeholder="Dosage e.g. 500mg" className="border border-surface-border rounded-lg px-3 py-2 text-[16px] outline-none focus:border-brand-teal" />
                    <input value={it.frequency} onChange={(e) => update(i, "frequency", e.target.value)} placeholder="Freq e.g. 3x daily" className="border border-surface-border rounded-lg px-3 py-2 text-[16px] outline-none focus:border-brand-teal" />
                    <input value={it.duration} onChange={(e) => update(i, "duration", e.target.value)} placeholder="Duration e.g. 7 days" className="border border-surface-border rounded-lg px-3 py-2 text-[16px] outline-none focus:border-brand-teal" />
                    <input value={it.quantity} onChange={(e) => update(i, "quantity", e.target.value)} type="number" min={1} placeholder="Qty" className="border border-surface-border rounded-lg px-3 py-2 text-[16px] outline-none focus:border-brand-teal" />
                  </div>
                ))}
              </div>
              <Button
                variant="ghost"
                onClick={() =>
                  setItems([...items, { name: "", dosage: "", frequency: "", duration: "", quantity: 1 }])
                }
                className="!min-h-[38px] text-sm mt-2"
              >
                <Plus size={15} /> Add medication
              </Button>
            </div>
            <Button onClick={issue} className="w-full">
              Issue prescription
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}

export default function DoctorDashboard() {
  const state = useApp();
  const consultations = state.consultations;
  const upcoming = consultations.filter((c) => c.status === "confirmed");
  const completed = consultations.filter((c) => c.status === "completed");
  const earnings = completed.reduce((s, c) => s + c.fee, 0);
  const patientName = "Amara Okafor";
  const [prescribing, setPrescribing] = useState(false);

  return (
    <Shell role="doctor" title="Doctor dashboard">
      <section className="rounded-2xl bg-gradient-to-br from-[#1D4ED8] to-[#4F46E5] text-white p-6 mb-6">
        <h2 className="text-lg font-bold">
          Welcome back, {state.currentUser?.fullName}
        </h2>
        <p className="text-white/85 text-sm mt-1">
          Dio has prepared case summaries for your queue.
        </p>
      </section>

      <div className="grid grid-cols-3 gap-2 mb-6">
        {[
          { icon: CalendarClock, n: upcoming.length, label: "Upcoming" },
          { icon: CheckCircle2, n: completed.length, label: "Completed" },
          { icon: Wallet, n: naira(earnings), label: "Earnings" },
        ].map((s) => (
          <Card key={s.label} className="p-4 text-center">
            <s.icon className="mx-auto text-blue-600 mb-1" size={18} />
            <p className="text-lg font-bold text-brand-navy">{s.n}</p>
            <p className="text-xs text-text-muted">{s.label}</p>
          </Card>
        ))}
      </div>

      <h2 className="font-bold text-brand-navy mb-3">Consultation queue</h2>
      {upcoming.length === 0 && completed.length === 0 ? (
        <EmptyState
          title="No consultations yet"
          message="When patients book you, they appear here with Dio's pre-built case summary."
        />
      ) : (
        <div className="space-y-3">
          {upcoming.map((c) => {
            const aiCase = state.cases.find((k) => k.id === c.caseId);
            return (
              <Card key={c.id} className="p-4">
                <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
                  <p className="font-semibold text-brand-navy text-sm">{patientName}</p>
                  <Badge tone="blue">
                    {format(new Date(c.scheduledAt), "EEE d MMM, h:mm a")}
                  </Badge>
                </div>
                {aiCase ? (
                  <div className="bg-surface-light rounded-xl p-3 mb-3">
                    <p className="text-xs font-semibold text-brand-teal uppercase tracking-wide mb-1">
                      Dio case summary
                    </p>
                    <p className="text-sm text-text-primary">
                      {aiCase.chiefComplaint ?? "Symptom conversation"} —{" "}
                      {aiCase.triageLevel} triage, Bucket {aiCase.bucket}
                      {aiCase.redFlags.length > 0 &&
                        ` · Red flags: ${aiCase.redFlags.join(", ")}`}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-text-muted mb-3">
                    Direct booking — no Dio case attached.
                  </p>
                )}
                <div className="flex gap-2">
                  <Button
                    onClick={() => state.updateConsultation(c.id, "completed")}
                    className="!min-h-[38px] text-sm"
                  >
                    <Video size={15} /> Join call (demo: completes)
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => state.updateConsultation(c.id, "cancelled")}
                    className="!min-h-[38px] text-sm !text-red-600"
                  >
                    Cancel
                  </Button>
                </div>
              </Card>
            );
          })}

          {completed.map((c) => (
            <Card key={c.id} className="p-4 flex items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-brand-navy text-sm">{patientName}</p>
                <p className="text-xs text-text-muted">
                  Completed · {format(new Date(c.scheduledAt), "d MMM")}
                </p>
              </div>
              <Button
                variant="secondary"
                onClick={() => setPrescribing(true)}
                className="!min-h-[38px] text-sm"
              >
                <FileText size={15} /> Write prescription
              </Button>
            </Card>
          ))}
        </div>
      )}

      {prescribing && <PrescriptionBuilder onClose={() => setPrescribing(false)} />}
    </Shell>
  );
}
