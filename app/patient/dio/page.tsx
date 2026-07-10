"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  MapPin,
  MessageCircleHeart,
  Phone,
  Send,
  Stethoscope,
} from "lucide-react";
import Shell from "@/components/Shell";
import { Button, Card, DioDots } from "@/components/ui";
import { useApp } from "@/lib/store";
import { cheaperGenericFor, MEDICATIONS, pharmacyById } from "@/lib/demo-data";
import { getCountry } from "@/lib/config/countries";
import { translate } from "@/lib/i18n";
import { AICase, naira } from "@/lib/types";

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
    <Card className="p-4 my-2 max-w-md">
      <p className="text-xs font-semibold text-brand-teal uppercase tracking-wide mb-2">
        Where to get this
      </p>
      <div className="space-y-2">
        {matches.slice(0, 3).map((m) => {
          const ph = pharmacyById(m.pharmacyId);
          return (
            <div
              key={m.id}
              className="flex items-center justify-between gap-2 bg-surface-light rounded-xl p-3"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-brand-navy truncate">
                  {m.name} {m.strength}
                </p>
                <p className="text-xs text-text-muted truncate">
                  {ph?.name} · {ph?.city} ·{" "}
                  {m.inStock ? naira(m.price) : "Out of stock"}
                </p>
              </div>
              <Button
                disabled={!m.inStock}
                onClick={() => order(m.id, m.pharmacyId)}
                className="!min-h-[36px] !px-3 text-xs shrink-0"
              >
                Order now
              </Button>
            </div>
          );
        })}
      </div>
      {cheaper && cheapestShown && (
        <p className="text-xs text-brand-green mt-3 flex items-start gap-1.5">
          <span className="font-semibold shrink-0">Save money:</span>
          <span>
            {cheaper.genericName} is the same active ingredient — {cheaper.name}{" "}
            at {pharmacyById(cheaper.pharmacyId)?.name} is {naira(cheaper.price)}{" "}
            vs {naira(cheapestShown.price)}.
          </span>
        </p>
      )}
    </Card>
  );
}

function EmergencyCard({ specialty, emergencyNumber }: { specialty?: string; emergencyNumber: string }) {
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
    <div className="my-2 max-w-md rounded-2xl border-2 border-red-300 bg-red-50 p-4">
      <p className="flex items-center gap-2 text-sm font-bold text-red-700 mb-3">
        <AlertTriangle size={18} /> {t("emergency.title")}
      </p>
      <div className="space-y-2">
        <Button
          variant="danger"
          href={`tel:${emergencyNumber}`}
          className="w-full"
        >
          <Phone size={16} /> {t("emergency.call")} · {emergencyNumber}
        </Button>
        <Button variant="secondary" onClick={shareLocation} className="w-full">
          <MapPin size={16} /> {t("emergency.shareLocation")}
        </Button>
        {located && (
          <p className="text-xs text-red-700 text-center">{located}</p>
        )}
        <Button
          variant="ghost"
          href={`/patient/doctors?specialty=${encodeURIComponent(specialty ?? "")}`}
          className="w-full"
        >
          <Stethoscope size={16} /> {t("emergency.seeDoctor")}
        </Button>
      </div>
    </div>
  );
}

function CaseCTA({ aiCase, emergencyNumber }: { aiCase: AICase; emergencyNumber: string }) {
  if (aiCase.bucket === "D")
    return (
      <EmergencyCard
        specialty={aiCase.specialtyRequired}
        emergencyNumber={emergencyNumber}
      />
    );
  if (aiCase.bucket === "C")
    return (
      <div className="my-2 max-w-md">
        <Button
          href={`/patient/doctors?specialty=${encodeURIComponent(
            aiCase.specialtyRequired ?? ""
          )}&caseId=${aiCase.id}`}
        >
          <Stethoscope size={16} /> See a {aiCase.specialtyRequired ?? "doctor"}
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
          profile: {
            fullName: state.currentUser?.fullName,
            city: state.currentUser?.city,
            country: country.name,
            emergencyNumber: country.emergencyNumber,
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
      <div className="flex flex-col items-center justify-center min-h-[60vh] max-w-md mx-auto text-center">
        <span className="w-14 h-14 rounded-full bg-surface-light flex items-center justify-center mb-4">
          <MessageCircleHeart className="text-brand-teal" size={26} />
        </span>
        <h1 className="text-lg font-bold text-brand-navy mb-2">
          Before we start
        </h1>
        <p className="text-sm text-text-secondary leading-relaxed mb-2">
          {t("dio.disclaimer")}
        </p>
        <p className="text-xs text-text-muted mb-6">
          Your local emergency number is{" "}
          <span className="font-semibold">{country.emergencyNumber}</span>.
        </p>
        <Button onClick={state.acceptDioDisclaimer} className="w-full">
          I understand — continue to Dio
        </Button>
      </div>
    );

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] md:h-[calc(100vh-140px)]">
      <div className="flex items-center gap-3 pb-3 border-b border-surface-border">
        <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0D9488] to-[#06B6D4] flex items-center justify-center">
          <MessageCircleHeart className="text-white" size={20} />
        </span>
        <div>
          <h1 className="font-bold text-brand-navy leading-tight">
            {t("dio.title")}
          </h1>
          <p className="text-xs text-text-muted">{t("dio.subtitle")}</p>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mt-2">
        <p className="text-[11px] text-amber-800 leading-snug">
          {t("dio.disclaimer")}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto py-4 space-y-3">
        {messages.length === 0 && (
          <div className="bg-surface-light rounded-2xl rounded-tl-md p-4 max-w-md">
            <p className="text-sm text-text-primary leading-relaxed">
              Hi {state.currentUser?.fullName.split(" ")[0]} — I&apos;m Dio.{" "}
              {t("dio.empty")}
            </p>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={m.id}>
            <div
              className={`p-4 max-w-md text-sm leading-relaxed whitespace-pre-wrap ${
                m.role === "assistant"
                  ? "bg-surface-light rounded-2xl rounded-tl-md text-text-primary"
                  : "bg-brand-teal text-white rounded-2xl rounded-tr-md ml-auto"
              }`}
            >
              {m.content}
            </div>
            {m.role === "assistant" &&
              i === messages.length - 1 &&
              aiCase?.bucket &&
              !thinking && (
                <CaseCTA aiCase={aiCase} emergencyNumber={country.emergencyNumber} />
              )}
          </div>
        ))}
        {thinking && (
          <div className="bg-surface-light rounded-2xl rounded-tl-md p-4 w-fit">
            <DioDots />
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="flex gap-2 pt-2 pb-1">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder={t("dio.placeholder")}
          className="flex-1 border border-surface-border focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/15 rounded-xl px-4 py-3 text-[16px] outline-none bg-white"
        />
        <Button onClick={send} disabled={!input.trim() || thinking} className="!px-4">
          <Send size={18} />
        </Button>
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
