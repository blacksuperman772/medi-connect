# MediConnect — MVP

AI-powered telehealth for Africa. A hospital on wheels: Dio (the AI health
companion) triages symptoms, matches patients to verified doctors, sources
medication from pharmacies, and follows up after delivery.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Zustand ·
Framer Motion · Zod. Production path: Supabase + OpenAI GPT-4o-mini + Agora +
Paystack (see `.env.example` and `supabase/migrations/`).

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. No credentials needed — the MVP runs fully in
**demo mode**.

## Demo mode

- **Auth** — the login page has one-click demo logins for all five roles
  (patient, doctor, nurse, pharmacy, admin). Data persists in localStorage.
- **Dio** — `/api/dio/chat` calls OpenAI GPT-4o-mini when `OPENAI_API_KEY` is
  set. Without it, a built-in triage engine produces the same
  `[TRIAGE:][BUCKET:][COMPLAINT:][OTC:][SPECIALTY:]` markers, so the whole
  pipeline (parsing → case update → CTAs) is the real code path either way.
- **Payments** — Paystack checkout is simulated (reference generated, order
  confirmed).

## The core loop to demo

1. Sign in as **Patient** → dashboard shows Dio's proactive check-in.
2. Open **Dio**, type e.g. *"I've had a headache since yesterday"* → answer the
   follow-up → Dio triages to **Bucket B** and shows **Where to Get This**
   (medication sourcing across pharmacy inventory, sorted in-stock → cheapest).
3. Order it → simulated Paystack payment → order confirmed.
4. Sign out, sign in as **Pharmacy** → advance the order:
   processing → shipped → **delivered**.
5. Sign back in as **Patient** → Dio has opened an **adherence case**, dose
   reminders are on the dashboard, and the order shows in Health History.
6. Try *"I've had a migraine for days"* → **Bucket C** → "See a Neurologist"
   routes to the doctor list pre-filtered by specialty with the Dio match
   banner → book a slot → sign in as **Doctor** to see the queue with Dio's
   case summary.

## What's built (MVP scope)

| Area | Status |
|---|---|
| Splash + Welcome page, feature cards | ✅ |
| Auth (demo) + role selection | ✅ |
| Patient dashboard: Dio check-in, reminders, quick actions | ✅ |
| Dio chat: API route, marker parsing, buckets A–D, CTAs | ✅ |
| Medication Sourcing Engine (Bucket B) | ✅ |
| Doctor list (specialty filter, Dio banner), profile, booking | ✅ |
| Pharmacy store, cart (one pharmacy per order), checkout, orders + stepper | ✅ |
| Delivery → Dio adherence case + reminders | ✅ |
| Health history timeline + stats | ✅ |
| Doctor / Pharmacy / Nurse / Admin dashboards | ✅ (light) |
| Supabase schema + RLS + adherence trigger | ✅ `supabase/migrations/0001_initial_schema.sql` |

## Safety & clinical guardrails (added after market review)

| Area | Status |
|---|---|
| **Rx prescription gate** — prescription-only meds can't be added/bought without a linked prescription; doctor issues one via the prescription builder to unlock | ✅ |
| **Dio clinical guardrails** — fail-safe "escalate up when unsure" protocol, persistent not-a-diagnosis disclaimer, first-use disclaimer gate, and a triage **audit log** of every decision | ✅ |
| **Emergency pathway (Bucket D)** — red flags route to a country-specific emergency number (`tel:` call), a "share my location" action, and immediate doctor CTA | ✅ |
| **Consent & data privacy** — consent capture at registration, `/privacy` plain-language policy, NDPR/GDPR-ready framing | ✅ |

## Global readiness & growth features

| Area | Status |
|---|---|
| **Multi-country config** (`lib/config/countries.ts`) — currency, emergency number, licensing bodies, languages, delivery fee per country. Nigeria live; Kenya & Ghana wired in to prove expansion is config, not a rewrite | ✅ |
| **i18n framework** (`lib/i18n/`) — English is the default/source of truth; other languages (Pidgin, Hausa, Yoruba, Igbo, Swahili, French) layer on with per-key English fallback | ✅ |
| **Cheaper-generic suggestions** — sourcing surfaces a lower-cost same-ingredient option for cash-paying patients | ✅ |
| **Low-bandwidth data-saver** mode — skips heavy transmission delays/animations; toggle in the header settings popover | ✅ |
| **License verification seam** (`lib/verification.ts`) — admin runs a registry check against the country's licensing body; swap `lookupRegistry` for the real API per market | ✅ |

> **Market research** behind these choices: Nigeria's out-of-pocket health spend is ~75% with only ~13% insured; ~30% of open-market drugs are counterfeit; 4,193 doctors left in 2024 (ratio ~1:2,600–5,000 vs WHO 1:600); top adoption blockers are power/bandwidth, language, and trust. See the review summary shared with the product owner.

## Next phases (per build brief)

- Supabase Auth + real data layer (swap the Zustand demo store)
- Provider onboarding with license upload + verification gate
- Agora video consultation rooms + prescription builder
- Nurse chat with per-minute billing via Supabase Realtime
- Real Paystack inline checkout + webhook at `/api/paystack/webhook`
- Notifications center, settings pages, full responsive/perf audit

---

Powered by KnoxxTech · Knoxx Holdings
