"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { MessageCircle, Pill, Plus, RefreshCw, User } from "lucide-react";
import Screen from "@/components/ios/Screen";
import { Button, useMounted } from "@/components/ios/controls";
import { CategoryTile, Tracker } from "@/components/ios/brand";
import { getCheckin, useApp } from "@/lib/store";
import { doctorById } from "@/lib/demo-data";
import { OrderStatus, naira } from "@/lib/types";

/** The store's order flow already has exactly these four stages. */
const STAGES = ["Requested", "Reviewed", "Shipped", "Delivered"];
const STAGE_INDEX: Record<OrderStatus, number> = {
  confirmed: 0,
  processing: 1,
  shipped: 2,
  delivered: 3,
  cancelled: 0,
};

const TILES = [
  {
    href: "/app/care",
    image: "/images/unit-consult.webp",
    eyebrow: "See a doctor",
    title: "Care that remembers",
  },
  {
    href: "/app/care?tab=pharmacy",
    image: "/images/unit-pharmacy.webp",
    eyebrow: "Medication",
    title: "Delivered, genuine",
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const state = useApp();
  const mounted = useMounted();

  const firstName = state.currentUser?.fullName.split(" ")[0] ?? "there";

  const checkin = mounted ? getCheckin(state) : null;
  const reminders = mounted ? state.reminders.filter((r) => r.status === "active") : [];
  const upcoming = mounted
    ? state.consultations.filter((c) => c.status === "confirmed" || c.status === "in_progress")
    : [];
  const openOrder = mounted
    ? state.orders.find((o) => o.status !== "delivered" && o.status !== "cancelled")
    : undefined;

  const orderHeadline = openOrder
    ? openOrder.status === "confirmed"
      ? "A provider is reviewing your treatment request"
      : openOrder.status === "processing"
      ? "Your pharmacy is preparing your treatment"
      : "Your treatment is on its way"
    : null;

  return (
    <Screen
      title={`Welcome back, ${firstName}`}
      titleSlot={
        <div className="flex items-start justify-between gap-4 pt-1">
          <h1 className="t-display t-display-lg">
            Welcome back,
            <br />
            {firstName}
          </h1>
          <Link
            href="/app/profile"
            aria-label="Profile"
            className="pressable-dim mt-1 flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full"
            style={{ background: "var(--sys-fill-tertiary)" }}
          >
            <User size={17} strokeWidth={1.9} />
          </Link>
        </div>
      }
    >
      {/* Treatment request status — the reference's hero card */}
      {openOrder && (
        <Link
          href={`/app/meds/${openOrder.id}`}
          className="pressable mt-6 block"
          style={{
            marginInline: "var(--margin)",
            background: "var(--sys-bg-tertiary)",
            borderRadius: "var(--radius-card)",
          }}
        >
          <div className="flex items-start gap-3 p-4 pb-3">
            <div className="min-w-0 flex-1">
              <p className="t-eyebrow">In progress</p>
              <p className="mt-1.5 t-headline leading-[1.25]">{orderHeadline}</p>
              <p className="mt-1 t-footnote text-[var(--label-secondary)]">
                {openOrder.items.map((i) => i.name).join(", ")}
              </p>
            </div>
            <div
              className="flex h-[54px] w-[54px] shrink-0 items-center justify-center"
              style={{ background: "var(--well-blue)", borderRadius: 12 }}
              aria-hidden
            >
              <Pill size={22} strokeWidth={1.6} className="text-[var(--label-secondary)]" />
            </div>
          </div>
          <div className="px-4 pb-4">
            <Tracker stages={STAGES} current={STAGE_INDEX[openOrder.status]} />
          </div>
        </Link>
      )}

      {/* Dio check-in */}
      {checkin && (
        <button
          onClick={() =>
            router.push(checkin.caseId ? `/app/dio?case=${checkin.caseId}` : "/app/dio")
          }
          className="pressable mt-3 block w-full text-left"
          style={{
            marginInline: "var(--margin)",
            width: "calc(100% - var(--margin) * 2)",
            background: "var(--well-mint)",
            borderRadius: "var(--radius-card)",
          }}
        >
          <span className="flex items-start gap-3 p-4">
            <MessageCircle
              size={17}
              strokeWidth={2}
              aria-hidden
              className="mt-[3px] shrink-0 text-[var(--tint)]"
            />
            <span className="min-w-0 flex-1">
              <span className="t-eyebrow">Dio</span>
              <span className="mt-1.5 block t-subhead text-[var(--label)]">
                {checkin.message}
              </span>
              <span className="mt-2.5 block t-caption font-bold uppercase tracking-[0.07em] text-[var(--tint)]">
                Reply
              </span>
            </span>
          </span>
        </button>
      )}

      {/* Subscriptions */}
      <section className="mt-8" style={{ marginInline: "var(--margin)" }}>
        <h2 className="t-title2">My subscriptions</h2>

        {reminders.length === 0 ? (
          <p className="mt-3 t-subhead text-[var(--label-secondary)]">
            Nothing on repeat yet. Treatments you order regularly show up here with
            their refill date.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {reminders.slice(0, 4).map((r) => (
                <li
                  key={r.id}
                  className="p-4"
                  style={{
                    background: "var(--sys-bg-tertiary)",
                    borderRadius: "var(--radius-card)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-[46px] w-[46px] shrink-0 items-center justify-center"
                      style={{ background: "var(--well-mint)", borderRadius: 11 }}
                      aria-hidden
                    >
                      <Pill size={19} strokeWidth={1.6} className="text-[var(--tint)]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="t-headline">
                        {r.medicationName} {r.dosage}
                      </p>
                      <p className="mt-[3px] t-footnote text-[var(--label-secondary)]">
                        {r.frequencyLabel} · refills{" "}
                        {format(new Date(r.nextAt), "EEE d MMM")}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3.5 flex items-center gap-2 border-t border-[var(--separator)] pt-3">
                    <Button
                      size="sm"
                      variant="gray"
                      onClick={() => state.logDose(r.id)}
                    >
                      <RefreshCw size={13} strokeWidth={2.2} /> Refill now
                    </Button>
                    <Button size="sm" variant="plain" href="/app/meds?tab=orders">
                      Manage
                    </Button>
                  </div>
                </li>
            ))}
          </ul>
        )}

        <Button variant="filled" className="mt-4 w-full" href="/app/care">
          <Plus size={16} strokeWidth={2.2} /> Add treatment
        </Button>
      </section>

      {/* Upcoming consultations */}
      {upcoming.length > 0 && (
        <section className="mt-8" style={{ marginInline: "var(--margin)" }}>
          <h2 className="t-title2">Upcoming</h2>
          <ul className="mt-4 space-y-3">
            {upcoming.map((c) => {
              const doc = doctorById(c.doctorId);
              return (
                <li
                  key={c.id}
                  className="flex items-center justify-between gap-3 p-4"
                  style={{
                    background: "var(--sys-bg-tertiary)",
                    borderRadius: "var(--radius-card)",
                  }}
                >
                  <div className="min-w-0">
                    <p className="t-headline">{doc?.name}</p>
                    <p className="mt-[2px] t-footnote text-[var(--label-secondary)]">
                      {format(new Date(c.scheduledAt), "EEE d MMM, h:mm a")}
                    </p>
                  </div>
                  <span className="shrink-0 t-subhead">{naira(c.fee)}</span>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Explore */}
      <section className="mt-8" style={{ marginInline: "var(--margin)" }}>
        <h2 className="t-title2">Explore care</h2>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {TILES.map((t) => (
            <CategoryTile key={t.eyebrow} {...t} />
          ))}
        </div>
      </section>

      {/* Promo */}
      <Link
        href="/app/dio"
        className="pressable-dim relative mt-8 block overflow-hidden"
        style={{
          marginInline: "var(--margin)",
          borderRadius: "var(--radius-card)",
          aspectRatio: "16/9",
        }}
      >
        <Image
          src="/images/patient-phone.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <span aria-hidden className="absolute inset-0 bg-black/45" />
        <span className="absolute inset-0 flex flex-col justify-end p-5 text-white">
          <span className="t-title2">Dio</span>
          <span className="mt-1 t-subhead text-white/85">
            More than a symptom checker
          </span>
        </span>
      </Link>
    </Screen>
  );
}
