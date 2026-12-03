import type { Medication, PrescriptionItem } from "./types";

/**
 * Matches a prescribed medication name to stocked products.
 *
 * Deliberately mirrors `hasPrescriptionFor` in the store (first word, case
 * insensitive): if the two disagree, a patient could add something to the
 * cart that the Rx gate then rejects, or vice versa.
 *
 * Takes the catalogue rather than importing it so the planner stays pure and
 * testable without the demo data.
 */
export function matchMedications(
  prescribedName: string,
  catalogue: Medication[]
): Medication[] {
  const key = prescribedName.trim().toLowerCase().split(" ")[0];
  if (!key) return [];
  return catalogue.filter(
    (m) =>
      m.inStock &&
      (m.name.toLowerCase().includes(key) ||
        m.genericName.toLowerCase().includes(key))
  );
}

export interface OrderLine {
  item: PrescriptionItem;
  med: Medication;
}

export interface OrderPlan {
  pharmacyId: string | null;
  lines: OrderLine[];
  /** Prescribed names the chosen pharmacy cannot fill. */
  unavailable: string[];
}

/**
 * Picks the single pharmacy that can fill the most of a prescription.
 *
 * An order belongs to one pharmacy (see `addToCart`'s pharmacy_conflict), so a
 * prescription spanning several has to be split. Rather than failing, this
 * fills what it can from the best-covering pharmacy — cheapest wins ties — and
 * names what is left over so the page can say so instead of silently dropping it.
 */
export function planPrescriptionOrder(
  items: PrescriptionItem[],
  catalogue: Medication[]
): OrderPlan {
  const candidates = new Map<string, OrderLine[]>();

  for (const item of items) {
    for (const med of matchMedications(item.name, catalogue)) {
      const lines = candidates.get(med.pharmacyId) ?? [];
      // Keep the cheapest match per prescribed item at each pharmacy.
      const existing = lines.find((l) => l.item.name === item.name);
      if (!existing) lines.push({ item, med });
      else if (med.price < existing.med.price) existing.med = med;
      candidates.set(med.pharmacyId, lines);
    }
  }

  const totalOf = (lines: OrderLine[]) =>
    lines.reduce((s, l) => s + l.med.price * l.item.quantity, 0);

  let best: { pharmacyId: string; lines: OrderLine[] } | null = null;
  // Array.from keeps this valid under the project's ES5 target.
  for (const [pharmacyId, lines] of Array.from(candidates.entries())) {
    if (
      !best ||
      lines.length > best.lines.length ||
      (lines.length === best.lines.length && totalOf(lines) < totalOf(best.lines))
    )
      best = { pharmacyId, lines };
  }

  if (!best)
    return { pharmacyId: null, lines: [], unavailable: items.map((i) => i.name) };

  const filled = new Set(best.lines.map((l) => l.item.name));
  return {
    pharmacyId: best.pharmacyId,
    lines: best.lines,
    unavailable: items.filter((i) => !filled.has(i.name)).map((i) => i.name),
  };
}
