/**
 * Self-check for the prescription -> cart planner.
 *   node --experimental-strip-types lib/prescriptions.test.mjs
 */
import assert from "node:assert/strict";
import { matchMedications, planPrescriptionOrder } from "./prescriptions.ts";

const item = (name, quantity = 1) => ({
  name,
  dosage: "",
  frequency: "",
  duration: "",
  quantity,
});

const med = (id, pharmacyId, name, price, opts = {}) => ({
  id,
  pharmacyId,
  name,
  genericName: opts.genericName ?? name,
  category: "Test",
  description: "",
  dosageForm: "Tablet",
  strength: "500mg",
  price,
  requiresPrescription: opts.rx ?? false,
  inStock: opts.inStock ?? true,
  stockQuantity: 10,
});

// pha-1 stocks Amoxicillin + Paracetamol; pha-2 has cheaper Paracetamol only;
// pha-3's Paracetamol is out of stock.
const CATALOGUE = [
  med("m1", "pha-1", "Amoxicillin", 2500, { rx: true }),
  med("m2", "pha-1", "Paracetamol", 800, { genericName: "Acetaminophen" }),
  med("m3", "pha-2", "Paracetamol", 700, { genericName: "Acetaminophen" }),
  med("m4", "pha-3", "Paracetamol", 650, { genericName: "Acetaminophen", inStock: false }),
];

// --- matching ---------------------------------------------------------
assert.equal(matchMedications("Amoxicillin 500mg", CATALOGUE).length, 1, "matches by name");
assert.equal(matchMedications("Acetaminophen", CATALOGUE).length, 2, "matches by generic name");
assert.equal(matchMedications("Zzzzmadeup", CATALOGUE).length, 0, "no false match");
assert.equal(matchMedications("", CATALOGUE).length, 0, "empty name matches nothing");
assert.equal(matchMedications("   ", CATALOGUE).length, 0, "blank name matches nothing");
assert.ok(
  matchMedications("Paracetamol", CATALOGUE).every((m) => m.inStock),
  "never offers out-of-stock products"
);

// --- single pharmacy --------------------------------------------------
const one = planPrescriptionOrder([item("Amoxicillin 500mg")], CATALOGUE);
assert.equal(one.pharmacyId, "pha-1");
assert.equal(one.lines.length, 1);
assert.deepEqual(one.unavailable, []);

// --- coverage beats price --------------------------------------------
// pha-2 has the cheaper Paracetamol, but only pha-1 can fill BOTH items.
const two = planPrescriptionOrder(
  [item("Amoxicillin"), item("Paracetamol")],
  CATALOGUE
);
assert.equal(two.pharmacyId, "pha-1", "coverage beats price");
assert.equal(two.lines.length, 2);
assert.deepEqual(two.unavailable, []);

// --- cheapest wins an equal-coverage tie ------------------------------
const tie = planPrescriptionOrder([item("Paracetamol")], CATALOGUE);
assert.equal(tie.pharmacyId, "pha-2", "cheapest wins when coverage ties");
assert.equal(tie.lines[0].med.price, 700);

// --- quantity is weighted in the tiebreak -----------------------------
assert.equal(
  planPrescriptionOrder([item("Paracetamol", 10)], CATALOGUE).pharmacyId,
  "pha-2"
);

// --- unfillable items are reported, not dropped -----------------------
const partial = planPrescriptionOrder(
  [item("Amoxicillin"), item("Zzzzmadeup")],
  CATALOGUE
);
assert.equal(partial.lines.length, 1);
assert.deepEqual(partial.unavailable, ["Zzzzmadeup"]);

// --- nothing fillable at all ------------------------------------------
const none = planPrescriptionOrder([item("Zzzzmadeup")], CATALOGUE);
assert.equal(none.pharmacyId, null);
assert.deepEqual(none.unavailable, ["Zzzzmadeup"]);
assert.deepEqual(planPrescriptionOrder([], CATALOGUE).lines, []);
assert.equal(planPrescriptionOrder([item("Paracetamol")], []).pharmacyId, null);

console.log("prescriptions: all checks passed");
