"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowUp,
  MapPin,
  Phone,
  Stethoscope,
} from "lucide-react";
import Shell from "@/components/Shell";
import { Button, DioDots, EYEBROW } from "@/components/ui";
import { useApp } from "@/lib/store";
import { cheaperGenericFor, MEDICATIONS, pharmacyById } from "@/lib/demo-data";
import { getCountry } from "@/lib/config/countries";
import { translate } from "@/lib/i18n";
import { AICase, naira } from "@/lib/types";
import { buildDioHistory } from "@/lib/dio/history";

function SourcingCard({ otc, caseId }: { otc: string; caseId: string }) {
  const router = useRouter();
  const addToCart = useApp((s) => s.addToCart);
  const clearCart = useApp((s) => s.clearCart);

  const matches = MEDICATIONS.filter((m) =>
    m.name.toLowerCase().includes(otc.toLowerCase())
  ).sort((a, b) =>
    a.inStock === b.inStock ? a.price - b.price : a.inStock ? -1 : 1
  );

  if (matches.length === 0) return null;

  // Cheaper same-ingredient option for cash-paying patients.
  const cheapestShown = matches.find((m) => m.inStock);
  const cheaper = cheapestShown ? cheaperGenericFor(cheapestShown) : null;

  const order = (medId: string, pharmacyId: string) => {
    const res = addToCart(medId, pharmacyId);
    if (!res.ok && res.reason === "pharmacy_conflict") {
      clearCart();
      addToCart(medId, pharmacyId);
    }
    router.push("/patient/cart?case=" + caseId);
  };

  return (
    <div className="my-6 max-w-[520px] border border-hair bg-white p-5">
      <p className={EYEBROW}>Where to get this</p>
      <div className="mt-4 border-t border-hair">
        {matches.slice(0, 3).map((m) => {
          const ph = pharmacyById(m.pharmacyId);
          return (
            <div
              key={m.id}
              className="flex items-center justify-between gap-3 border-b border-hair py-3.5"
            >
              <div className="min-w-0">
                <p className="truncate text-[14px] font-semibold text-ink">
                  {m.name} {m.strength}
                </p>
                <p className="mt-0.5 truncate text-[12.5px] text-ink-mute">
                  {ph?.name} · {ph?.city} ·{" "}
                  {m.inStock ? naira(m.price) : "Out of stock"}
                </p>
              </div>
              <Button
                size="sm"
                disabled={!m.inStock}
                onClick={() => order(m.id, m.pharmacyId)}
                className="shrink-0"
              >
                Order
              </Button>
            </div>
          );
        })}
      </div>
      {cheaper && cheapestShown && (
        <p className="mt-4 border-l-2 border-green-dark pl-3 text-[12.5px] leading-[1.7] text-green-dark">
          <span className="font-semibold">Save money:</span>{" "}
          {cheaper.genericName} is the same active ingredient — {cheaper.name} at{" "}
          {pharmacyById(cheaper.pharmacyId)?.name} is {naira(cheaper.price)} vs{" "}
          {naira(cheapestShown.price)}.
        </p>
      )}
    </div>
  );
}

function EmergencyCard({
  specialty,
  emergencyNumber,
}: {
  specialty?: string;
  emergencyNumber: string;
}) {
  const [located, setLocated] = useState<string | null>(null);
  const lang = useApp((s) => s.language);
  const t = (k: Parameters<typeof translate>[1]) => translate(lang, k);

  const shareLocation = () => {
    if (!navigator.geolocation) {
      setLocated("Location not available on this device");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        setLocated(
          `Shared: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`
        ),
      () => setLocated("Couldn't get location — please describe where you are")
    );
  };

  return (
    <div className="my-6 max-w-[520px] border-2 border-red-700 bg-white p-5">
      <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-red-700">
        <AlertTriangle size={15} strokeWidth={2} /> {t("emergency.title")}
      </p>
      <div className="mt-5 space-y-2.5">
        <Button variant="danger" href={`tel:${emergencyNumber}`} className="w-full">
          <Phone size={16} strokeWidth={1.8} /> {t("emergency.call")} · {emergencyNumber}
        </Button>
        <Button variant="secondary" onClick={shareLocation} className="w-full">
          <MapPin size={16} strokeWidth={1.8} /> {t("emergency.shareLocation")}
        </Button>
        {located && (
          <p className="text-center text-[12.5px] text-red-700">{located}</p>
        )}
        <Button
          variant="ghost"
          href={`/patient/doctors?specialty=${encodeURIComponent(specialty ?? "")}`}
          className="w-full"
        >
          <Stethoscope size={16} strokeWidth={1.8} /> {t("emergency.seeDoctor")}
        </Button>
      </div>
    </div>
  );
}

function CaseCTA({
  aiCase,
  emergencyNumber,
}: {
  aiCase: AICase;
  emergencyNumber: string;
}) {
  if (aiCase.bucket === "D")
    return (
      <EmergencyCard
        specialty={aiCase.specialtyRequired}
        emergencyNumber={emergencyNumber}
      />
    );
  if (aiCase.bucket === "C")
    return (
      <div className="my-6 max-w-[520px]">
        <Button
          variant="accent"
          href={`/patient/doctors?specialty=${encodeURIComponent(
            aiCase.specialtyRequired ?? ""
          )}&caseId=${aiCase.id}`}
        >
          <Stethoscope size={16} strokeWidth={1.8} /> See a{" "}
          {aiCase.specialtyRequired ?? "doctor"}
        </Button>
      </div>
    );
  if (aiCase.bucket === "B" && aiCase.otcRecommendation)
    return <SourcingCard otc={aiCase.otcRecommendation} caseId={aiCase.id} />;
  return null;
}

function DioChat() {
  const params = useSearchParams();
  const state = useApp();
  const country = getCountry(state.countryCode);
  const t = (k: Parameters<typeof translate>[1]) => translate(state.language, k);
  const [caseId, setCaseId] = useState<string | null>(params.get("case"));
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const aiCase = state.cases.find((c) => c.id === caseId);
  const messages = state.messages.filter((m) => m.caseId === caseId);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, thinking]);

  const send = async () => {
    const text = input.trim();
    if (!text || thinking) return;
    setInput("");

    let cid = caseId;
    if (!cid) {
      const c = state.createCase("triage");
      cid = c.id;
      setCaseId(cid);
    }
    state.addMessage(cid, "user", text);

    setThinking(true);
    try {
      const history = useApp
        .getState()
        .messages.filter((m) => m.caseId === cid)
        .map((m) => ({ role: m.role, content: m.content }));
      const res = await fetch("/api/dio/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history,
          // Shape must match the route's schema — unknown keys are stripped
          // silently, so the onboarding answers are mapped, not passed raw.
          profile: {
            fullName: state.currentUser?.fullName,
            city: state.patientProfile?.city ?? state.currentUser?.city,
            country: country.name,
            emergencyNumber: country.emergencyNumber,
            ...buildDioHistory(state.patientProfile),
          },
        }),
      });
      if (!res.ok) throw new Error("Dio unavailable");
      const data: {
        content: string;
        markers: Record<string, unknown>;
        engine: string;
      } = await res.json();

      // Transmission delay scales with response length (skip in data-saver).
      if (!state.dataSaver)
        await new Promise((r) =>
          setTimeout(r, Math.min(600 + data.content.length * 4, 2200))
        );
      state.addMessage(cid, "assistant", data.content);
      state.applyMarkers(cid, data.markers);
      state.recordAudit(cid, data.engine ?? "unknown", data.markers);
    } catch {
      state.addMessage(
        cid,
        "assistant",
        "I'm having trouble connecting right now. Give me a moment and try again."
      );
    } finally {
      setThinking(false);
    }
  };

  // First-use medical disclaimer gate.
  if (!state.dioDisclaimerAcceptedAt)
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[480px] flex-col justify-center">
        <p className={EYEBROW}>Before we start</p>
        <h1
          className="mt-3 font-extrabold leading-[1.08] tracking-tightest text-ink"
          style={{ fontSize: "clamp(1.5rem, 3.4vw, 2rem)" }}
        >
          Dio is a guide, not a diagnosis.
        </h1>
        <p className="mt-5 text-[14.5px] leading-[1.75] text-ink-soft">
          {t("dio.disclaimer")}
        </p>
        <p className="mt-4 text-[13px] text-ink-mute">
          Your local emergency number is{" "}
          <span className="font-semibold text-ink">{country.emergencyNumber}</span>.
        </p>
        <div className="mt-9 border-t border-hair pt-7">
          <Button variant="accent" onClick={state.acceptDioDisclaimer} className="w-full">
            I understand — continue
          </Button>
        </div>
      </div>
    );

  return (
    <div className="mx-auto flex h-[calc(100vh-210px)] max-w-[620px] flex-col lg:h-[calc(100vh-180px)]">
      <header className="border-b border-hair pb-4">
        <p className={EYEBROW}>{t("dio.subtitle")}</p>
        <h1 className="mt-1.5 text-[19px] font-bold tracking-tightest text-ink">
          {t("dio.title")}
        </h1>
      </header>

      <div className="flex-1 overflow-y-auto py-8">
        {messages.length === 0 && (
          <p className="max-w-[48ch] border-l-2 border-green-dark pl-5 text-[16px] leading-[1.85] text-ink-soft">
            Hi {state.currentUser?.fullName.split(" ")[0]} — I&apos;m Dio.{" "}
            {t("dio.empty")}
          </p>
        )}

        <div className="space-y-8">
          {messages.map((m, i) => (
            <div key={m.id}>
              {m.role === "assistant" ? (
                <p className="max-w-[52ch] whitespace-pre-wrap border-l-2 border-green-dark pl-5 text-[16px] leading-[1.85] text-ink-soft">
                  {m.content}
                </p>
              ) : (
                <p className="ml-auto max-w-[44ch] whitespace-pre-wrap bg-canvas px-5 py-3.5 text-[15px] leading-[1.7] text-ink">
                  {m.content}
                </p>
              )}
              {m.role === "assistant" &&
                i === messages.length - 1 &&
                aiCase?.bucket &&
                !thinking && (
                  <CaseCTA aiCase={aiCase} emergencyNumber={country.emergencyNumber} />
                )}
            </div>
          ))}
          {thinking && (
            <div className="border-l-2 border-green-dark pl-5">
              <DioDots />
            </div>
          )}
        </div>
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-hair pt-4">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder={t("dio.placeholder")}
            aria-label={t("dio.placeholder")}
            className="flex-1 border border-hair bg-white px-4 py-3 text-[16px] text-ink outline-none transition-colors duration-200 placeholder:text-ink-mute/70 focus:border-blue"
          />
          <Button
            onClick={send}
            disabled={!input.trim() || thinking}
            ariaLabel="Send"
            className="!px-4"
          >
            <ArrowUp size={18} strokeWidth={2} />
          </Button>
        </div>
        <p className="mt-2.5 text-[11px] leading-[1.6] text-ink-mute">
          {t("dio.disclaimer")}
        </p>
      </div>
    </div>
  );
}

export default function DioPage() {
  return (
    <Shell role="patient">
      <Suspense>
        <DioChat />
      </Suspense>
    </Shell>
  );
}
