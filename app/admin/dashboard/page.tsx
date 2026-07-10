"use client";

import { useState } from "react";
import { CheckCircle2, ScanLine, ShieldCheck, Users, XCircle, Flag } from "lucide-react";
import Shell from "@/components/Shell";
import { Badge, Button, Card } from "@/components/ui";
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
    <Shell role="admin" title="Admin dashboard">
      <section className="rounded-2xl bg-gradient-to-br from-[#0A1628] to-[#1E3A5F] text-white p-6 mb-6">
        <h2 className="text-lg font-bold">Platform overview</h2>
        <p className="text-white/80 text-sm mt-1">
          Verification is the moat — nothing goes live to patients unverified.
        </p>
      </section>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
        {[
          { icon: Users, n: verified, label: "Verified providers" },
          { icon: ShieldCheck, n: queue.filter((p) => p.status === "pending").length, label: "Pending review" },
          { icon: CheckCircle2, n: consultations.length, label: "Consultations" },
          { icon: Flag, n: orders.length, label: "Orders" },
        ].map((s) => (
          <Card key={s.label} className="p-4 text-center">
            <s.icon className="mx-auto text-brand-teal mb-1" size={18} />
            <p className="text-lg font-bold text-brand-navy">{s.n}</p>
            <p className="text-xs text-text-muted">{s.label}</p>
          </Card>
        ))}
      </div>

      <h2 className="font-bold text-brand-navy mb-3">Verification queue</h2>
      <div className="space-y-3">
        {queue.map((p) => (
          <Card key={p.id} className="p-4">
            <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
              <p className="font-semibold text-brand-navy text-sm">{p.name}</p>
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
            <p className="text-xs text-text-muted capitalize mb-2">
              {p.type} · {country.licensing[p.type]} #{p.licenseNumber}
            </p>
            {p.checkResult && (
              <p
                className={`text-xs mb-3 rounded-lg px-2.5 py-1.5 ${
                  p.checkResult.startsWith("Verified")
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {p.checkResult}
              </p>
            )}
            {p.status === "pending" && (
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="secondary"
                  onClick={() => runCheck(p.id)}
                  className="!min-h-[38px] text-sm"
                >
                  <ScanLine size={15} /> Run registry check
                </Button>
                <Button
                  onClick={() => decide(p.id, "approved")}
                  className="!min-h-[38px] text-sm"
                >
                  <CheckCircle2 size={15} /> Approve
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => decide(p.id, "rejected")}
                  className="!min-h-[38px] text-sm !text-red-600"
                >
                  <XCircle size={15} /> Reject
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </Shell>
  );
}
