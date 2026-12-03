"use client";

import { useState } from "react";
import { CheckCircle2, ScanLine, XCircle } from "lucide-react";
import Shell, { PageHead } from "@/components/Shell";
import { Badge, Button, Card, SectionHead } from "@/components/ui";
import { DOCTORS, NURSES, PHARMACIES } from "@/lib/demo-data";
import { useApp } from "@/lib/store";
import { checkLicense, ProviderType } from "@/lib/verification";
import { getCountry } from "@/lib/config/countries";

interface PendingProvider {
  id: string;
  name: string;
  type: ProviderType;
  licenseNumber: string;
  status: "pending" | "approved" | "rejected";
  checkResult?: string;
}

const INITIAL_QUEUE: PendingProvider[] = [
  { id: "q1", name: "Dr. Segun Adewale", type: "doctor", licenseNumber: "MDCN48213", status: "pending" },
  { id: "q2", name: "Nurse Grace Etim", type: "nurse", licenseNumber: "NMCN10992", status: "pending" },
  { id: "q3", name: "Zenith Care Pharmacy", type: "pharmacy", licenseNumber: "PCN5541", status: "pending" },
  { id: "q4", name: "Dr. Unverifiable Name", type: "doctor", licenseNumber: "PENDINGDOC", status: "pending" },
];

export default function AdminDashboard() {
  const orders = useApp((s) => s.orders);
  const consultations = useApp((s) => s.consultations);
  const countryCode = useApp((s) => s.countryCode);
  const country = getCountry(countryCode);
  const [queue, setQueue] = useState(INITIAL_QUEUE);

  const runCheck = (id: string) =>
    setQueue((q) =>
      q.map((p) => {
        if (p.id !== id) return p;
        const res = checkLicense(countryCode, p.type, p.licenseNumber);
        return { ...p, checkResult: res.message };
      })
    );

  const decide = (id: string, status: "approved" | "rejected") =>
    setQueue((q) => q.map((p) => (p.id === id ? { ...p, status } : p)));

  const verified = DOCTORS.length + NURSES.length + PHARMACIES.length;

  return (
    <Shell role="admin">
      <PageHead
        eyebrow="Platform"
        title="Verification is the moat."
        lead="Nothing reaches a patient unverified. Every provider is checked against their national registry before they go live."
      />

      <div className="mb-12 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-10">
        {[
          { n: verified, label: "Verified providers" },
          { n: queue.filter((p) => p.status === "pending").length, label: "Pending review" },
          { n: consultations.length, label: "Consultations" },
          { n: orders.length, label: "Orders" },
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

      <SectionHead eyebrow="Awaiting review" title="Verification queue" />
      <div className="space-y-3">
        {queue.map((p) => (
          <Card key={p.id} className="p-5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[14.5px] font-semibold text-ink">{p.name}</p>
              <Badge
                tone={
                  p.status === "approved"
                    ? "green"
                    : p.status === "rejected"
                    ? "red"
                    : "yellow"
                }
              >
                {p.status}
              </Badge>
            </div>
            <p className="mb-3 text-[12.5px] capitalize text-ink-mute">
              {p.type} · {country.licensing[p.type]} #{p.licenseNumber}
            </p>
            {p.checkResult && (
              <p
                className={`mb-4 border-l-2 pl-3 text-[12.5px] leading-[1.6] ${
                  p.checkResult.startsWith("Verified")
                    ? "border-green-dark text-green-dark"
                    : "border-amber-600 text-amber-700"
                }`}
              >
                {p.checkResult}
              </p>
            )}
            {p.status === "pending" && (
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="secondary" onClick={() => runCheck(p.id)}>
                  <ScanLine size={14} strokeWidth={1.8} /> Run registry check
                </Button>
                <Button size="sm" variant="accent" onClick={() => decide(p.id, "approved")}>
                  <CheckCircle2 size={14} strokeWidth={1.8} /> Approve
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => decide(p.id, "rejected")}
                  className="!text-red-700"
                >
                  <XCircle size={14} strokeWidth={1.8} /> Reject
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </Shell>
  );
}
