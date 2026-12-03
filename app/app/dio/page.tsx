"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertTriangle, ArrowUp, MapPin, Phone, Stethoscope } from "lucide-react";
import { Button } from "@/components/ios/controls";
import { useApp } from "@/lib/store";
import { cheaperGenericFor, MEDICATIONS, pharmacyById } from "@/lib/demo-data";
import { getCountry } from "@/lib/config/countries";
import { buildDioHistory } from "@/lib/dio/history";
import { translate } from "@/lib/i18n";
import { AICase, naira } from "@/lib/types";

/** Attached under a Dio message; styled as an iOS card, not a bubble. */
function Attachment({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="mt-2 overflow-hidden"
      style={{
        background: "var(--sys-bg-tertiary)",
        borderRadius: "var(--radius-card)",
        maxWidth: "88%",
      }}
    >
      {children}
    </div>
  );
}

function Sourcing({ otc }: { otc: string }) {
  const router = useRouter();
  const addToCart = useApp((s) => s.addToCart);
  const clearCart = useApp((s) => s.clearCart);

  const matches = MEDICATIONS.filter((m) =>
    m.name.toLowerCase().includes(otc.toLowerCase())
  ).sort((a, b) => (a.inStock === b.inStock ? a.price - b.price : a.inStock ? -1 : 1));
  if (matches.length === 0) return null;

  const cheapestShown = matches.find((m) => m.inStock);
  const cheaper = cheapestShown ? cheaperGenericFor(cheapestShown) : null;

  const order = (medId: string, pharmacyId: string) => {
    const res = addToCart(medId, pharmacyId);
    if (!res.ok && res.reason === "pharmacy_conflict") {
      clearCart();
      addToCart(medId, pharmacyId);
    }
    router.push("/app/meds?tab=cart");
  };

  return (
    <Attachment>
      <p className="t-section px-4 pb-1 pt-3">Where to get this</p>
      {matches.slice(0, 3).map((m, i) => {
        const ph = pharmacyById(m.pharmacyId);
        return (
          <div
            key={m.id}
            className={`flex items-center gap-3 px-4 py-2.5 ${
              i < Math.min(matches.length, 3) - 1 ? "hairline-b" : ""
            }`}
          >
            <span className="min-w-0 flex-1">
              <span className="block truncate t-subhead font-semibold">
                {m.name} {m.strength}
              </span>
              <span className="block truncate t-caption text-[var(--label-secondary)]">
                {ph?.name} · {m.inStock ? naira(m.price) : "Out of stock"}
              </span>
            </span>
            <Button
              size="sm"
              variant="tinted"
              disabled={!m.inStock}
              onClick={() => order(m.id, m.pharmacyId)}
            >
              Order
            </Button>
          </div>
        );
      })}
      {cheaper && cheapestShown && (
        <p className="px-4 pb-3 pt-1 t-caption text-[var(--tint)]">
          {cheaper.genericName} is the same active ingredient — {naira(cheaper.price)} at{" "}
          {pharmacyById(cheaper.pharmacyId)?.name}.
        </p>
      )}
    </Attachment>
  );
}

function Emergency({ specialty, number }: { specialty?: string; number: string }) {
  const [located, setLocated] = useState<string | null>(null);
  const lang = useApp((s) => s.language);
  const t = (k: Parameters<typeof translate>[1]) => translate(lang, k);

  const share = () => {
    if (!navigator.geolocation) return setLocated("Location unavailable on this device");
    navigator.geolocation.getCurrentPosition(
      (p) =>
        setLocated(
          `Shared: ${p.coords.latitude.toFixed(4)}, ${p.coords.longitude.toFixed(4)}`
        ),
      () => setLocated("Couldn't get location — describe where you are")
    );
  };

  return (
    <Attachment>
      <div className="p-4">
        <p className="flex items-center gap-2 t-footnote font-semibold uppercase tracking-[0.4px] text-[var(--red)]">
          <AlertTriangle size={14} strokeWidth={2.4} /> {t("emergency.title")}
        </p>
        <div className="mt-3 space-y-2">
          <Button variant="filled" destructive className="w-full" href={`tel:${number}`}>
            <Phone size={16} strokeWidth={2.2} /> {t("emergency.call")} · {number}
          </Button>
          <Button variant="gray" className="w-full" onClick={share}>
            <MapPin size={16} strokeWidth={2.2} /> {t("emergency.shareLocation")}
          </Button>
          {located && (
            <p className="t-caption text-center text-[var(--red)]">{located}</p>
          )}
          <Button
            variant="plain"
            className="w-full"
            href={`/app/care?specialty=${encodeURIComponent(specialty ?? "")}`}
          >
            <Stethoscope size={16} strokeWidth={2.2} /> {t("emergency.seeDoctor")}
          </Button>
        </div>
      </div>
    </Attachment>
  );
}

function CaseCTA({ aiCase, number }: { aiCase: AICase; number: string }) {
  if (aiCase.bucket === "D")
    return <Emergency specialty={aiCase.specialtyRequired} number={number} />;
  if (aiCase.bucket === "C")
    return (
      <div className="mt-2">
        <Button
          variant="tinted"
          size="sm"
          href={`/app/care?specialty=${encodeURIComponent(
            aiCase.specialtyRequired ?? ""
          )}&caseId=${aiCase.id}`}
        >
          <Stethoscope size={14} strokeWidth={2.2} /> See a{" "}
          {aiCase.specialtyRequired ?? "doctor"}
        </Button>
      </div>
    );
  if (aiCase.bucket === "B" && aiCase.otcRecommendation)
    return (
      <>
        <Sourcing otc={aiCase.otcRecommendation} />
        <div className="mt-2">
          <Button size="sm" variant="tinted" href={`/app/care/plan/${aiCase.id}`}>
            See your full plan
          </Button>
        </div>
      </>
    );
  return null;
}

function Chat() {
  const params = useSearchParams();
  const state = useApp();
  const country = getCountry(state.countryCode);
  const t = (k: Parameters<typeof translate>[1]) => translate(state.language, k);
  const [caseId, setCaseId] = useState<string | null>(params.get("case"));
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const aiCase = state.cases.find((c) => c.id === caseId);
  const messages = state.messages.filter((m) => m.caseId === caseId);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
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
            city: state.patientProfile?.city ?? state.currentUser?.city,
            country: country.name,
            emergencyNumber: country.emergencyNumber,
            ...buildDioHistory(state.patientProfile),
          },
        }),
      });
      if (!res.ok) throw new Error("unavailable");
      const data: { content: string; markers: Record<string, unknown>; engine: string } =
        await res.json();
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

  if (!state.dioDisclaimerAcceptedAt)
    return (
      <div className="scroller flex-1 overflow-y-auto">
        <div className="flex min-h-full flex-col justify-center px-[var(--margin)] py-10">
          <h2 className="t-title1">Dio is a guide, not a diagnosis.</h2>
          <p className="t-body mt-4 text-[var(--label-secondary)]">
            {t("dio.disclaimer")}
          </p>
          <p className="t-subhead mt-4 text-[var(--label-secondary)]">
            Your local emergency number is{" "}
            <span className="font-semibold text-[var(--label)]">
              {country.emergencyNumber}
            </span>
            .
          </p>
          <Button
            variant="filled"
            className="mt-8 w-full"
            onClick={state.acceptDioDisclaimer}
          >
            I understand
          </Button>
        </div>
      </div>
    );

  const bubble =
    "max-w-[78%] whitespace-pre-wrap px-[14px] py-[9px] t-body";

  return (
    <>
      <div className="scroller flex-1 overflow-y-auto px-[var(--margin)]">
        {messages.length === 0 && (
          <div className="flex flex-col items-start gap-2 pt-2">
            <div
              className={bubble}
              style={{
                background: "var(--sys-fill-tertiary)",
                borderRadius: 20,
                borderBottomLeftRadius: 6,
              }}
            >
              Hi {state.currentUser?.fullName.split(" ")[0]} — I&apos;m Dio.{" "}
              {t("dio.empty")}
            </div>
          </div>
        )}

        <div className="space-y-2 pb-3 pt-2">
          {messages.map((m, i) => (
            <div key={m.id}>
              <div className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={bubble}
                  style={
                    m.role === "user"
                      ? {
                          background: "var(--tint)",
                          color: "var(--on-tint)",
                          borderRadius: 20,
                          borderBottomRightRadius: 6,
                        }
                      : {
                          background: "var(--sys-fill-tertiary)",
                          borderRadius: 20,
                          borderBottomLeftRadius: 6,
                        }
                  }
                >
                  {m.content}
                </div>
              </div>
              {m.role === "assistant" &&
                i === messages.length - 1 &&
                aiCase?.bucket &&
                !thinking && (
                  <CaseCTA aiCase={aiCase} number={country.emergencyNumber} />
                )}
            </div>
          ))}

          {thinking && (
            <div className="flex justify-start">
              <div
                className="flex items-center gap-[5px] px-[16px] py-[14px]"
                style={{
                  background: "var(--sys-fill-tertiary)",
                  borderRadius: 20,
                  borderBottomLeftRadius: 6,
                }}
                aria-label="Dio is typing"
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="typing-dot h-[7px] w-[7px] rounded-full bg-[var(--label-secondary)]"
                    style={{ animationDelay: `${i * 0.16}s` }}
                  />
                ))}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>
      </div>

      {/* Composer, pinned above the tab bar the way Messages pins its input */}
      <div className="material-bar hairline-t shrink-0 px-[var(--margin)] py-2">
        <div className="flex items-end gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder={t("dio.placeholder")}
            aria-label={t("dio.placeholder")}
            className="min-h-[36px] flex-1 bg-transparent px-[14px] py-[7px] t-body outline-none placeholder:text-[var(--label-secondary)]"
            style={{
              border: "0.5px solid var(--separator)",
              borderRadius: 18,
            }}
          />
          <button
            onClick={send}
            disabled={!input.trim() || thinking}
            aria-label="Send"
            className="pressable-dim flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full transition-opacity"
            style={{
              background: input.trim() && !thinking ? "var(--tint)" : "var(--label-quaternary)",
              color: input.trim() && !thinking ? "var(--on-tint)" : "#fff",
            }}
          >
            <ArrowUp size={19} strokeWidth={2.6} />
          </button>
        </div>
      </div>
    </>
  );
}

export default function DioScreen() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[var(--sys-bg)]">
      <header className="material-bar hairline-b status-pad z-30 shrink-0">
        <div className="flex h-[var(--navbar-h)] flex-col items-center justify-center">
          <span className="t-headline leading-none">Dio</span>
          <span className="t-caption2 mt-[2px] text-[var(--label-secondary)]">
            Your health companion
          </span>
        </div>
      </header>
      <Suspense fallback={<div className="flex-1" />}>
        <Chat />
      </Suspense>
      <div className="pb-safe shrink-0" style={{ height: "var(--tabbar-h)" }} aria-hidden />
    </div>
  );
}
