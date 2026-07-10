"use client";

import { useRouter } from "next/navigation";
import { User, Stethoscope, HeartPulse, Pill } from "lucide-react";
import { useApp } from "@/lib/store";
import { Role } from "@/lib/types";

const ROLES: {
  role: Role;
  title: string;
  desc: string;
  icon: typeof User;
  gradient: string;
}[] = [
  {
    role: "patient",
    title: "I'm a Patient",
    desc: "Get care, talk to Dio, order medications",
    icon: User,
    gradient: "from-[#0D9488] to-[#06B6D4]",
  },
  {
    role: "doctor",
    title: "I'm a Doctor",
    desc: "Consult patients over video, issue prescriptions",
    icon: Stethoscope,
    gradient: "from-[#1D4ED8] to-[#4F46E5]",
  },
  {
    role: "nurse",
    title: "I'm a Nurse",
    desc: "Support patients over chat, earn per minute",
    icon: HeartPulse,
    gradient: "from-[#0891B2] to-[#0D9488]",
  },
  {
    role: "pharmacy",
    title: "I'm a Pharmacy",
    desc: "Sell medications, fulfil orders, chat with patients",
    icon: Pill,
    gradient: "from-[#7C3AED] to-[#8B5CF6]",
  },
];

export default function RoleSelectPage() {
  const router = useRouter();
  const user = useApp((s) => s.currentUser);
  const login = useApp((s) => s.login);

  const choose = (role: Role) => {
    login(role, user?.fullName, user?.email);
    router.push(`/${role}/dashboard`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg">
        <h1 className="text-2xl font-bold text-brand-navy text-center mb-2">
          How will you use MediConnect?
        </h1>
        <p className="text-sm text-text-secondary text-center mb-8">
          Providers are license-verified before going live to patients.
        </p>
        <div className="grid gap-3">
          {ROLES.map(({ role, title, desc, icon: Icon, gradient }) => (
            <button
              key={role}
              onClick={() => choose(role)}
              className="group flex items-center gap-4 p-4 bg-white rounded-2xl border border-surface-border hover:border-brand-teal hover:-translate-y-0.5 transition-all duration-200 text-left"
            >
              <span
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} text-white flex items-center justify-center shrink-0`}
              >
                <Icon size={24} />
              </span>
              <span>
                <span className="block font-bold text-brand-navy">{title}</span>
                <span className="block text-sm text-text-secondary">{desc}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
