# Medi Connect — Healthcare Expert Validation Pack

## Purpose
Run this interview with at least **3 people** who have direct clinical or health-system experience:
- 1 practicing clinician (doctor / nurse)
- 1 digital health / health-tech operator
- 1 patient-safety / regulatory / compliance mind (optional but ideal)

Record their answers verbatim. We will iterate the product until red flags are resolved.

---

## Part A — Clinical Safety & Triage Philosophy

1. **Triage buckets:** We route patients into A (self-care), B (OTC meds), C (doctor), D (emergency). Do these buckets map correctly to real clinical reasoning in your market? What’s missing?
2. **Red-flag detection:** If a patient says “I can’t breathe” or “severe chest pain,” our system immediately escalates and tells them to call emergency services. What red-flag wording would you add for your population?
3. **OTC vs prescription boundary:** We only recommend OTC medicines and route anything else to a doctor. Review our current OTC guidance — is there anything here that could become a prescription-gate or age-condition risk?
4. **Pediatrics / pregnancy / chronic disease:** Our rule is: if the user is a child, pregnant, or has chronic conditions, we escalate to a doctor rather than recommending OTC. Do you agree, or should we be more nuanced?
5. **Follow-up logic:** After a delivery, Dio asks about adherence and offers reminders. As a clinician, do you trust an AI to manage simple adherence nudges? Under what conditions would you want a human nurse to take over?

## Part B — Doctor & Provider Workflow

6. **Case summary:** In our doctor flow, Dio pre-builds a case summary before the consultation. Review the fields/fields we pre-populate. What would make this summary genuinely useful rather than noise?
7. **Prescription builder:** Our doctors issue prescriptions via a simple in-app form. As a provider, is that workflow enough, or do you need structured ICD coding, dosage calculators, allergy-checks, or gov-form exports here?
8. **Emergency routing:** When Dio routes a patient to a doctor with Bucket C/D, we pre-filter doctors by specialty. Does this specialty list match your registry taxonomy?

## Part C — Pharmacy & Medications

9. **Medication sourcing:** For cash-paying patients, we explicitly show cheaper same-ingredient alternatives. Clinicians: is this ethically sound? Pharmacists: could this create any liability or formulary issue?
10. **Inventory + order flow:** Pharmacy sees orders advance confirmed → processing → shipped → delivered. Any missing statuses, alerts, or compliance checks you expect?
11. **Drug interaction checks:** Currently we don’t block interactions at checkout. Should we add interaction or allergy cross-checks at the prescription/cart/checkout gate?

## Part D — Data, Privacy & Regulatory

12. **Data model:** We currently store triage rationale, chat history, prescriptions, orders, and audit logs in a demo store. Which fields feel sensitive enough that they must be encrypted end-to-end or access-logged?
13. **Consent model:** We ask for consent at registration and offer export/delete. What else must we surface for patients to feel safe — e.g., explicit consent for AI triage, secondary uses, research opt-in, etc.?
14. **Regulatory expectation in target markets:** Nigeria + GCC/UAE expansion. Which registration, licensing, or data-localization rules should shape our architecture decisions now vs later?

## Part E — Trust, Psychology & Adoption

15. **Dio disclaimer gate:** First-time users must accept a “this is guidance, not a diagnosis” notice before using Dio. Is the wording correct, and is the placement optimal?
16. **Low-literacy / low-bandwidth use:** We have a data-saver toggle and local-language ambitions. What else do you expect from a telehealth product for broad-market Africa + GCC adoption?
17. **Counterfeit-drug concern:** Nigeria open-market counterfeit rate is a key adoption blocker. How should the platform visibly reassure patients that routed medications are genuine?
18. **Patient escalation behavior:** If Dio routes them to a doctor but they instead take OTC advice and skip care, how do we design accountability without creating legal/clinical exposure?

---

## Expert Feedback Tracker

| # | Expert | Role | Top concern | Priority change | Status |
|---|--------|------|-------------|-----------------|--------|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |

## Next actions after interview
1. Resolve all P0 concerns before investor / accelerator submission.
2. Create a clinical-governance review checklist for future AI prompt changes.
3. Document “riskiest-in-medical-terms” flow paths: emergency triage, OTC recommendation, prescription gating.
