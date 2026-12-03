/**
 * Self-check for buildDioHistory. No framework — run it with:
 *   npx tsx lib/dio/history.test.mjs
 * or, with no tsx installed:
 *   node --experimental-strip-types lib/dio/history.test.mjs
 */
import assert from "node:assert/strict";
import { buildDioHistory } from "./history.ts";

const base = {
  dateOfBirth: "1990-01-01",
  sex: "female",
  city: "Lagos",
  phone: "+234",
  conditions: [],
  allergies: [],
  medications: "",
  emergencyContactName: "",
  emergencyContactPhone: "",
  completedAt: "",
};

// no profile at all
assert.deepEqual(buildDioHistory(null), {});

// "None" is dropped from both lists, never sent as a condition
const none = buildDioHistory({ ...base, conditions: ["None"], allergies: ["None"] });
assert.deepEqual(none.chronicConditions, []);
assert.deepEqual(none.allergies, []);

// real entries survive
const real = buildDioHistory({
  ...base,
  conditions: ["Asthma", "Diabetes"],
  allergies: ["Penicillin"],
});
assert.deepEqual(real.chronicConditions, ["Asthma", "Diabetes"]);
assert.deepEqual(real.allergies, ["Penicillin"]);

// medications split on commas and newlines, blanks dropped
const meds = buildDioHistory({
  ...base,
  medications: "Metformin 500mg,\n Salbutamol inhaler , ,",
});
assert.deepEqual(meds.currentMedications, ["Metformin 500mg", "Salbutamol inhaler"]);
assert.deepEqual(buildDioHistory(base).currentMedications, []);

// age is derived, and nonsense dates are omitted rather than sent as NaN
assert.equal(typeof buildDioHistory(base).age, "number");
assert.ok(buildDioHistory(base).age > 30);
assert.equal(buildDioHistory({ ...base, dateOfBirth: "" }).age, undefined);
assert.equal(buildDioHistory({ ...base, dateOfBirth: "not-a-date" }).age, undefined);
assert.equal(buildDioHistory({ ...base, dateOfBirth: "2400-01-01" }).age, undefined); // future
assert.equal(buildDioHistory({ ...base, dateOfBirth: "1700-01-01" }).age, undefined); // >120

console.log("buildDioHistory: all checks passed");
