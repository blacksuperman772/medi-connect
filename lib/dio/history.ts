import type { PatientProfile } from "../types";

export interface DioHistory {
  age?: number;
  allergies: string[];
  chronicConditions: string[];
  currentMedications: string[];
}

/**
 * Maps the onboarding answers onto the shape the /api/dio/chat route accepts.
 * The route's zod schema strips unknown keys silently, so a mismatch here
 * loses the patient's history without any error — hence the explicit mapping
 * and the test beside it.
 *
 * "None" is a UI affordance meaning "nothing to report", not a condition, so
 * it is dropped rather than sent to the model as one.
 */
export function buildDioHistory(p: PatientProfile | null): Partial<DioHistory> {
  if (!p) return {};
  const clean = (list: string[]) => list.filter((v) => v !== "None");
  const dob = new Date(p.dateOfBirth);
  const years = Number.isNaN(dob.getTime())
    ? NaN
    : Math.floor((Date.now() - dob.getTime()) / (365.25 * 86_400_000));
  const age = Number.isNaN(years) || years < 0 || years > 120 ? undefined : years;
  return {
    ...(age !== undefined ? { age } : {}),
    allergies: clean(p.allergies),
    chronicConditions: clean(p.conditions),
    currentMedications: p.medications
      ? p.medications
          .split(/[,\n]/)
          .map((m) => m.trim())
          .filter(Boolean)
      : [],
  };
}
