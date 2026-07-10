# Demo Guide — Medi Connect (10 minutes or less)

## Setup
- Open http://localhost:3000
- Have one tab on landing, one tab logged in as patient.
- If live API key is present, show real Dio; otherwise use demo flow.

## Flow 1: Landing + language (30 seconds)
- Show global language switcher.
- Switch to Arabic, Spanish, French, or Swahili briefly.
- Explain: “Localisation is structural, not add-on.”

## Flow 2: Dio triage (90 seconds)
- Open `/patient/dio`
- Type: “I have a headache and mild fever.”
- Show Dio’s structured response: safety check, likely cause, red-flag escalation notice, next step.
- Emphasise safety rails and booking handoff.

## Flow 3: Doctor matching + booking (90 seconds)
- Navigate to doctors.
- Show search/filter + Dio specialty match banner.
- Open a doctor and book a consultation.
- Show confirmation state.

## Flow 4: Pharmacy + checkout (90 seconds)
- Open pharmacy catalogue.
- Add medication, show cart, checkout.
- Show order confirmation and demo Paystack note.

## Flow 5: Order tracking (30 seconds)
- Open order detail.
- Show status timeline and delivery address.

## Flow 6: Nurse + admin (60 seconds)
- Nurse dashboard: show waiting/active session UX.
- Admin dashboard: show verification queue and registry check.

## Closing line
“This is Day 1. The architecture already scales from patient care to hospital ops, pharmacy, lab, and insurance.”
