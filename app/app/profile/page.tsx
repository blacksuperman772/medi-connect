"use client";

import { useRouter } from "next/navigation";
import {
  Globe,
  MapPin,
  ShieldCheck,
  Signal,
  FileText,
  Clock,
  HeartPulse,
  TriangleAlert,
} from "lucide-react";
import Screen from "@/components/ios/Screen";
import { Group, Row, RowIcon } from "@/components/ios/List";
import { Toggle, useMounted } from "@/components/ios/controls";
import { useApp } from "@/lib/store";
import { COUNTRIES, CountryCode, LANGUAGE_NAMES, getCountry } from "@/lib/config/countries";

export default function ProfileScreen() {
  const router = useRouter();
  const mounted = useMounted();
  const state = useApp();
  const user = state.currentUser;
  const p = state.patientProfile;
  const country = getCountry(state.countryCode);

  const age = p?.dateOfBirth
    ? Math.floor((Date.now() - new Date(p.dateOfBirth).getTime()) / (365.25 * 86_400_000))
    : null;

  const list = (v?: string[]) =>
    !v || v.length === 0 || (v.length === 1 && v[0] === "None") ? "None recorded" : v.join(", ");

  return (
    <Screen title="Profile">
      {/* Identity header */}
      <div
        className="mt-[22px] flex items-center gap-3.5 p-4"
        style={{
          marginInline: "var(--margin)",
          background: "var(--sys-bg-tertiary)",
          borderRadius: "var(--radius-card)",
        }}
      >
        <span
          className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full t-title2"
          style={{ background: "var(--tint)", color: "var(--on-tint)" }}
          aria-hidden
        >
          {(user?.fullName ?? "?").charAt(0)}
        </span>
        <span className="min-w-0">
          <span className="block truncate t-title3">{mounted ? user?.fullName : " "}</span>
          <span className="block truncate t-footnote text-[var(--label-secondary)]">
            {mounted ? user?.email : " "}
          </span>
        </span>
      </div>

      <Group header="Health record" footer="Dio uses this to judge what's normal for you. A doctor sees it before prescribing.">
        <Row inset={57} leading={<RowIcon color="#ff3b30"><HeartPulse size={16} strokeWidth={2.2} /></RowIcon>}
             title="Conditions" value={mounted ? list(p?.conditions) : ""} />
        <Row inset={57} leading={<RowIcon color="#ff9500"><TriangleAlert size={16} strokeWidth={2.2} /></RowIcon>}
             title="Allergies" value={mounted ? list(p?.allergies) : ""} />
        <Row inset={57} leading={<RowIcon color="var(--tint)"><FileText size={16} strokeWidth={2.2} /></RowIcon>}
             title="Medication"
             subtitle={mounted ? (p?.medications || "None recorded") : ""} />
        <Row inset={57} last leading={<RowIcon color="#0d6efd"><Clock size={16} strokeWidth={2.2} /></RowIcon>}
             title="Age" value={mounted && age !== null ? `${age}` : "Not set"} />
      </Group>

      <Group header="Region">
        <Row
          inset={57}
          leading={<RowIcon color="#0d6efd"><Globe size={16} strokeWidth={2.2} /></RowIcon>}
          title="Language"
          trailing={
            <select
              value={state.language}
              onChange={(e) => state.setLanguage(e.target.value as typeof state.language)}
              aria-label="Language"
              className="bg-transparent t-body text-[var(--label-secondary)] outline-none"
            >
              {country.languages.map((l) => (
                <option key={l} value={l}>{LANGUAGE_NAMES[l]}</option>
              ))}
            </select>
          }
        />
        <Row
          inset={57}
          last
          leading={<RowIcon color="var(--tint)"><MapPin size={16} strokeWidth={2.2} /></RowIcon>}
          title="Country"
          subtitle={`Emergency ${country.emergencyNumber}`}
          trailing={
            <select
              value={state.countryCode}
              onChange={(e) => state.setCountry(e.target.value as CountryCode)}
              aria-label="Country"
              className="bg-transparent t-body text-[var(--label-secondary)] outline-none"
            >
              {Object.values(COUNTRIES).map((c) => (
                <option key={c.code} value={c.code}>{c.name}</option>
              ))}
            </select>
          }
        />
      </Group>

      <Group header="App" footer="Data saver skips Dio's typing delay and loads lighter assets on slow connections.">
        <Row
          inset={57}
          last
          leading={<RowIcon color="#8e8e93"><Signal size={16} strokeWidth={2.2} /></RowIcon>}
          title="Data saver"
          trailing={
            <Toggle
              checked={mounted ? state.dataSaver : false}
              onChange={state.toggleDataSaver}
              label="Data saver"
            />
          }
        />
      </Group>

      <Group>
        <Row inset={57} href="/privacy"
             leading={<RowIcon color="#30b0c7"><ShieldCheck size={16} strokeWidth={2.2} /></RowIcon>}
             title="Privacy & data" />
        <Row inset={57} last href="/terms"
             leading={<RowIcon color="#8e8e93"><FileText size={16} strokeWidth={2.2} /></RowIcon>}
             title="Terms of service" />
      </Group>

      <Group footer="MediConnect · Powered by KnoxxTech">
        <Row
          last
          destructive
          center
          chevron={false}
          title="Sign out"
          onClick={() => {
            state.logout();
            router.push("/app");
          }}
        />
      </Group>
    </Screen>
  );
}
