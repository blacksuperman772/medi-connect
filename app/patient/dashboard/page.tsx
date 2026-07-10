"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MessageCircleHeart,
  Stethoscope,
  Pill,
  HeartPulse,
  Clock,
  X,
  Check,
  Video,
} from "lucide-react";
import { format } from "date-fns";
import Shell from "@/components/Shell";
import { Badge, Button, Card } from "@/components/ui";
import { getCheckin, useApp } from "@/lib/store";
import { doctorById } from "@/lib/demo-data";
import { naira } from "@/lib/types";

const MODULES = [
  { href: "/patient/dio", label: "Talk to Dio", icon: MessageCircleHeart, desc: "Symptom check & guidance" },
  { href: "/patient/doctors", label: "See a Doctor", icon: Stethoscope, desc: "Video consultations" },
  { href: "/patient/pharmacies", label: "Order Medication", icon: Pill, desc: "Delivered to your door" },
  { href: "/patient/nurses", label: "Chat with a Nurse", icon: HeartPulse, desc: "Everyday care support" },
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

  const openCheckin = () => {
    if (checkin?.caseId) router.push(`/patient/dio?case=${checkin.caseId}`);
    else router.push("/patient/dio");
  };

  return (
    <Shell role="patient">
      <section className="rounded-2xl bg-gradient-to-br from-[#0D9488] to-[#06B6D4] text-white p-6 mb-6">
        <h1 className="font-display text-xl md:text-2xl font-bold">Hello, {firstName} 👋</h1>
        <p className="text-white/85 text-sm mt-1">
          Your health, connected &amp; cared for.
        </p>
      </section>

      {checkin && (
        <Card className="p-4 mb-6 border-l-4 !border-l-brand-teal">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-full bg-surface-light flex items-center justify-center shrink-0">
              <MessageCircleHeart className="text-brand-teal" size={20} />
            </span>
            <div className="flex-1">
              <p className="text-xs font-semibold text-brand-teal uppercase tracking-wide mb-0.5">
                Dio checked in
              </p>
              <p className="text-sm text-text-primary leading-relaxed">
                {checkin.message}
              </p>
              <div className="flex gap-2 mt-3">
                <Button onClick={openCheckin} className="!min-h-[38px] !px-4 text-sm">
                  Reply to Dio
                </Button>
                <Button
                  variant="ghost"
                  onClick={state.dismissCheckin}
                  className="!min-h-[38px] !px-3 text-sm"
                >
                  <X size={16} /> Dismiss
                </Button>
              </div>
            </div>
          </div>
        </Card>
      )}

      {activeReminders.length > 0 && (
        <Card className="p-4 mb-6 bg-surface-light border-brand-teal/30">
          <h2 className="font-bold text-brand-navy text-sm mb-3 flex items-center gap-2">
            <Pill size={16} className="text-brand-teal" /> Medication reminders
          </h2>
          <div className="space-y-2">
            {activeReminders.slice(0, 3).map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between bg-white rounded-xl p-3"
              >
                <div>
                  <p className="text-sm font-semibold text-brand-navy">
                    {r.medicationName} {r.dosage}
                  </p>
                  <p className="text-xs text-text-muted">
                    {r.frequencyLabel} · next {format(new Date(r.nextAt), "h:mm a")}
                    {r.lastTakenAt &&
                      ` · last taken ${format(new Date(r.lastTakenAt), "h:mm a")}`}
                  </p>
                </div>
                <Button
                  variant="secondary"
                  onClick={() => state.logDose(r.id)}
                  className="!min-h-[36px] !px-3 text-xs"
                >
                  <Check size={14} /> Taken
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {upcoming.length > 0 && (
        <div className="mb-6">
          <h2 className="font-bold text-brand-navy mb-3">Upcoming consultations</h2>
          <div className="space-y-2">
            {upcoming.map((c) => {
              const doc = doctorById(c.doctorId);
              return (
                <Card key={c.id} className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                      <Video className="text-blue-600" size={18} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-brand-navy">
                        {doc?.name} · {doc?.specialty}
                      </p>
                      <p className="text-xs text-text-muted">
                        {format(new Date(c.scheduledAt), "EEE d MMM, h:mm a")} ·{" "}
                        {naira(c.fee)}
                      </p>
                    </div>
                  </div>
                  <Badge tone="blue">Confirmed</Badge>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      <h2 className="font-bold text-brand-navy mb-3">Quick actions</h2>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {MODULES.map(({ href, label, icon: Icon, desc }) => (
          <Link key={href} href={href}>
            <Card hover className="p-4 h-full">
              <div className="w-10 h-10 rounded-xl bg-surface-light flex items-center justify-center mb-2.5">
                <Icon className="text-brand-teal" size={20} />
              </div>
              <p className="font-semibold text-brand-navy text-sm">{label}</p>
              <p className="text-xs text-text-muted mt-0.5">{desc}</p>
            </Card>
          </Link>
        ))}
      </div>

      <Link href="/patient/health-history">
        <Card hover className="p-4 flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-surface-light flex items-center justify-center">
            <Clock className="text-brand-teal" size={20} />
          </span>
          <div className="flex-1">
            <p className="font-semibold text-brand-navy text-sm">Health history</p>
            <p className="text-xs text-text-muted">
              {state.cases.length} AI case(s) · {state.consultations.length}{" "}
              consultation(s) · {state.orders.length} order(s)
            </p>
          </div>
        </Card>
      </Link>
    </Shell>
  );
}
