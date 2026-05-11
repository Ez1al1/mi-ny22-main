/**
 * Single source of truth for the MI-NY allotted section at Roslyn Cemetery.
 * Used by the plot selector, find-a-grave search, and (in the future) the
 * admin reservation backend.
 */

export type PlotStatus = "available" | "reserved" | "occupied" | "held";

export interface Plot {
  id: string;
  /** Display label shown in the grid */
  label: string;
  status: PlotStatus;
  /** Row letter, A–F. */
  row: string;
  /** Column number within row. */
  col: number;
  /** Optional metadata (filled in for occupied/reserved plots) */
  occupant?: {
    nameInitials: string;
    bornYear?: number;
    passedYear?: number;
  };
}

/* ── Pricing constants ─────────────────────────────────────────────── */

// Required at the time of grave purchase / reservation:
export const PRICE_PER_PLOT       = 6000;

// Deferrable — can be paid upfront or later (at time of burial):
export const OPENING_PRICE        = 2000;
export const HEADSTONE_PRICE      = 4000;
export const LIFETIME_CARE_FEE    = 1000;
export const FUNERAL_SERVICES_FEE = 4000;

// Day-of-burial scheduling fees:
export const SATURDAY_SURCHARGE   = 700;

export const PAYMENT_PLAN_MIN_PLOTS = 2;
export const PAYMENT_PLAN_MONTHS    = 12;

/** All-in cost for a single grave + complete burial (sticker price). */
export const TOTAL_ALL_IN_PER_GRAVE =
  PRICE_PER_PLOT +
  OPENING_PRICE +
  HEADSTONE_PRICE +
  LIFETIME_CARE_FEE +
  FUNERAL_SERVICES_FEE;

/** Total addressable graves in this section. */
export const TOTAL_GRAVES = 51;

const row = (letter: string, n: number, status: PlotStatus = "available"): Plot => ({
  id: `${letter}${n}`,
  label: `${letter}${n}`,
  status,
  row: letter,
  col: n,
});

/**
 * The 51 graves in Section A.
 * Walkways removed at the data level — they're now purely visual (drawn in
 * the aerial map / selector chrome), not interactive cells.
 *
 * Layout:
 *   Row A — A1 to A10  (A1 currently occupied)
 *   Row B — B1 to B10
 *   Row C — C1 to C10
 *   Row D — D1 to D10
 *   Row E — E1 to E10
 *   Row F — F1         (single grave; future expansion)
 */
export const PLOTS: Plot[] = [
  { ...row("A", 1, "occupied"), occupant: { nameInitials: "M. S.", passedYear: 2024 } },
  ...Array.from({ length: 9 }, (_, i) => row("A", i + 2)),

  ...Array.from({ length: 10 }, (_, i) => row("B", i + 1)),
  ...Array.from({ length: 10 }, (_, i) => row("C", i + 1)),
  ...Array.from({ length: 10 }, (_, i) => row("D", i + 1)),
  ...Array.from({ length: 10 }, (_, i) => row("E", i + 1)),

  row("F", 1),
];

export function formatCurrency(num: number) {
  return "$" + num.toLocaleString(undefined, { minimumFractionDigits: 0 });
}
