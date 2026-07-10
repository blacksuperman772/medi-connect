# Medi Connect — Internal Healthcare Standards Audit

## What this is
A pre-interview self-audit of Dio, the UI, data model, and compliance story against:
- WHO digital health guidelines
- AMA / medical AI guardrails spirit
- HIPAA/SOC 2 hygiene principles
- NDPR/GDPR consent framing
- Digital health safety patterns from verified platforms (Babylon, Doctolib, Zocdoc analogues)

---

## Triage & AI Safety

| Check | Location | Result | Notes |
|-------|----------|--------|-------|
| No definitive diagnosis | `lib/dio/prompt.ts`, `app/api/dio/chat/route.ts` | ✅ Present | Keep “guidance only” wording strict. |
| Emergency escalation | `lib/dio/mock.ts`, `lib/dio/prompt.ts` | ✅ Present | Add obstetric and pediatric-specific red flags. |
| Fail-safe escalation | `lib/dio/prompt.ts` | ✅ Present | Good: always up-escalate when unsure. |
| Prescription-only gate | `lib/store.ts: addToCart` | ✅ Present | Add clinical interaction check next. |
| Audit log | `lib/store.ts: recordAudit` | ✅ Present | Ensure this becomes immutable server-side in Supabase. |
| Disclaimer gate | `app/patient/dio/page.tsx` | ✅ Present | Make agree-to-disclaimer state clearer and persistent. |

### Issues found
- **P0:** Pediatric and obstetric red flags are partial. Add exact scripts for: infant high fever, pregnancy bleeding, post-partum issues.
- **P1:** No allergy / current-medication context in the patient intake before bucket decision. It is passed to the LLM but not enforced in triage rules.
- **P2:** “Self-care” bucket gives no medication advice, which is safe, but could feel too weak for mild complaints. We should offer structured self-care templates.

## Data Model & Privacy Hygenie

| Check | Location | Result | Notes |
|-------|----------|--------|-------|
| PII fields explicit | `lib/types.ts` | ⚠️ Partial | Phone, DOB, address exist in concept but not fully modeled in store. |
| PHI fields explicit | `lib/types.ts` | ✅ Partial | Allergies + chronic conditions + medication lists are present. |
| Encryption at rest/in transit | `README.md`, `.env.example` | ⚠️ Placeholder | Must become actual Supabase RLS + TLS config. |
| Consent capture | `app/register/page.tsx` | ✅ Present | Add separate AI-triage consent + marketing opt-in later. |
| Export/delete | mentioned in UI | ⚠️ Planned | Needs real implementation in Supabase. |
| Audit trail | `lib/store.ts: auditLog` | ✅ Present | Move to server-side once Supabase is live. |

## Regulatory Fit

| Check | Result | Notes |
|-------|--------|-------|
| UAE healthcare authorities | ⚠️ Mentioned in docs | Need explicit ADGM/DOH Abu Dhabi licensing strategy document. |
| Nigeria healthcare authorities | ⚠️ Mentioned in README | Need MDCN, NAFDAC, and NDPR mapping to product flows. |
| Emergency number localization | ✅ Present | Driven by `lib/config/countries.ts`. Expand to Ghana/Kenya. |
| License verification | ✅ Present | `lib/verification.ts` exists; needs real registry APIs per market. |

## UX / Clinical Trust

| Check | Result | Notes |
|-------|--------|-------|
| Disclaimer persistence | ✅ Present | Make it unmissable, not just banner text. |
| Emergency pathway visibility | ✅ Present | `EmergencyCard` is clear. |
| Language justice | ⚠️ Framework only | Add Pidgin/Hausa/Yoruba mock coverage; beyond English in UAE: Arabic. |
| Low-bandwidth mode | ✅ Present | Toggle exists; needs perf validation under throttled networks. |
| Verification badge | ✅ Present | Helps trust, but should link to credential details. |

## Summary
Top blockers to resolve with experts:
1. Pediatric/obstetric triage refinement
2. Allergy/medication context impacting OTC recommendation
3. Supabase RLS + immutable audit logging plan
4. UAE + Nigeria regulatory mapping document
