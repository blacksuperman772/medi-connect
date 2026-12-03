"use client";

import { useState } from "react";
import { format } from "date-fns";
import {
  CheckCircle2,
  FileText,
  Plus,
  Video,
  X,
} from "lucide-react";
import Shell, { PageHead } from "@/components/Shell";
import { Badge, Button, Card, EYEBROW, EmptyState, Input, SectionHead } from "@/components/ui";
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
      <Card className="max-h-[90vh] w-full overflow-y-auto sm:max-w-lg">
        <div className="sticky top-0 flex items-center justify-between border-b border-hair bg-white px-5 py-4">
          <h2 className="flex items-center gap-2 text-[15px] font-bold tracking-tightest text-ink">
            <FileText size={16} strokeWidth={1.5} className="text-blue" /> Write prescription
          </h2>
          <button onClick={onClose} aria-label="Close" className="p-1.5 text-ink-mute hover:text-ink">
            <X size={18} />
          </button>
        </div>

        {done ? (
          <div className="px-6 py-12 text-center">
            <CheckCircle2 className="mx-auto mb-4 text-green-dark" strokeWidth={1.3} size={34} />
            <p className="text-[15px] font-bold tracking-tightest text-ink">Prescription issued</p>
            <p className="mx-auto mt-2 mb-7 max-w-[38ch] text-[13.5px] leading-[1.7] text-ink-soft">
              The patient has been notified and can now order the prescribed
              medication from a verified pharmacy.
            </p>
            <Button onClick={onClose}>Done</Button>
          </div>
        ) : (
          <div className="space-y-5 p-5">
            <Input label="Diagnosis" value={diagnosis} onChange={setDiagnosis} placeholder="e.g. Bacterial throat infection" />
            <Input label="Notes for patient" value={notes} onChange={setNotes} placeholder="e.g. Complete the full course" />
            <div>
              <p className="mb-2 text-[13px] font-semibold text-ink">Medications</p>
              <div className="space-y-3">
                {items.map((it, i) => (
                  <div key={i} className="grid grid-cols-2 gap-2 border border-hair bg-canvas p-3">
                    <input
                      value={it.name}
                      onChange={(e) => update(i, "name", e.target.value)}
                      placeholder="Medication (e.g. Amoxicillin)"
                      className="col-span-2 border border-hair bg-white px-3 py-2.5 text-[16px] text-ink outline-none transition-colors duration-200 placeholder:text-ink-mute/70 focus:border-blue"
                    />
                    <input value={it.dosage} onChange={(e) => update(i, "dosage", e.target.value)} placeholder="Dosage e.g. 500mg" className="border border-hair bg-white px-3 py-2.5 text-[16px] text-ink outline-none transition-colors duration-200 placeholder:text-ink-mute/70 focus:border-blue" />
                    <input value={it.frequency} onChange={(e) => update(i, "frequency", e.target.value)} placeholder="Freq e.g. 3x daily" className="border border-hair bg-white px-3 py-2.5 text-[16px] text-ink outline-none transition-colors duration-200 placeholder:text-ink-mute/70 focus:border-blue" />
                    <input value={it.duration} onChange={(e) => update(i, "duration", e.target.value)} placeholder="Duration e.g. 7 days" className="border border-hair bg-white px-3 py-2.5 text-[16px] text-ink outline-none transition-colors duration-200 placeholder:text-ink-mute/70 focus:border-blue" />
                    <input value={it.quantity} onChange={(e) => update(i, "quantity", e.target.value)} type="number" min={1} placeholder="Qty" className="border border-hair bg-white px-3 py-2.5 text-[16px] text-ink outline-none transition-colors duration-200 placeholder:text-ink-mute/70 focus:border-blue" />
                  </div>
                ))}
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() =>
                  setItems([...items, { name: "", dosage: "", frequency: "", duration: "", quantity: 1 }])
                }
                className="mt-3"
              >
                <Plus size={14} strokeWidth={1.8} /> Add medication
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
    <Shell role="doctor">
      <PageHead
        eyebrow="Your practice"
        title={state.currentUser?.fullName ?? "Doctor"}
        lead="Dio summarises every case before it reaches you, so you open a consultation already knowing what it is about."
      />

      <div className="mb-12 grid grid-cols-3 gap-6 sm:gap-10">
        {[
          { n: upcoming.length, label: "Upcoming" },
          { n: completed.length, label: "Completed" },
          { n: naira(earnings), label: "Earnings" },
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

      <SectionHead eyebrow="Queue" title="Consultations" />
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
              <Card key={c.id} className="p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[14.5px] font-semibold text-ink">{patientName}</p>
                  <Badge tone="blue">
                    {format(new Date(c.scheduledAt), "EEE d MMM, h:mm a")}
                  </Badge>
                </div>
                {aiCase ? (
                  <div className="mb-4 border-l-2 border-green-dark pl-4">
                    <p className={EYEBROW}>Dio case summary</p>
                    <p className="mt-2 text-[13.5px] leading-[1.7] text-ink-soft">
                      {aiCase.chiefComplaint ?? "Symptom conversation"} —{" "}
                      {aiCase.triageLevel} triage, Bucket {aiCase.bucket}
                      {aiCase.redFlags.length > 0 &&
                        ` · Red flags: ${aiCase.redFlags.join(", ")}`}
                    </p>
                  </div>
                ) : (
                  <p className="mb-4 text-[12.5px] text-ink-mute">
                    Direct booking — no Dio case attached.
                  </p>
                )}
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => state.updateConsultation(c.id, "completed")}>
                    <Video size={14} strokeWidth={1.8} /> Join call
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => state.updateConsultation(c.id, "cancelled")}
                    className="!text-red-700"
                  >
                    Cancel
                  </Button>
                </div>
              </Card>
            );
          })}

          {completed.map((c) => (
            <Card key={c.id} className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div>
                <p className="text-[14.5px] font-semibold text-ink">{patientName}</p>
                <p className="mt-1 text-[12.5px] text-ink-mute">
                  Completed · {format(new Date(c.scheduledAt), "d MMM")}
                </p>
              </div>
              <Button size="sm" variant="secondary" onClick={() => setPrescribing(true)}>
                <FileText size={14} strokeWidth={1.8} /> Write prescription
              </Button>
            </Card>
          ))}
        </div>
      )}

      {prescribing && <PrescriptionBuilder onClose={() => setPrescribing(false)} />}
    </Shell>
  );
}
