/**
 * Single source of truth for the MI-NY allotted section at Roslyn Cemetery.
 * Used by the plot selector, find-a-grave search, and (in the future) the
 * admin reservation backend.
 */

export type PlotStatus = "available" | "reserved" | "occupied" | "path" | "spacer" | "held";

export interface Plot {
  id: string;
  /** Display label shown in the grid */
  label: string;
  status: PlotStatus;
  /** Row letter, A–F. Absent for paths/spacers. */
  row?: string;
  /** Column number within row, 1–10. Absent for paths/spacers. */
  col?: number;
  /** Optional metadata (filled in for occupied/reserved plots) */
  occupant?: {
    nameInitials: string; // privacy: never store full names in client code
    bornYear?: number;
    passedYear?: number;
  };
}

export const PRICE_PER_PLOT       = 6000;
export const OPENING_PRICE        = 2000;
export const HEADSTONE_PRICE      = 4000;
export const LIFETIME_CARE_FEE    = 1000;
export const PAYMENT_PLAN_MIN_PLOTS = 2;
export const PAYMENT_PLAN_MONTHS    = 12;

/** Total addressable graves in this section. */
export const TOTAL_GRAVES = 51;

const row = (letter: string, n: number, status: PlotStatus = "available"): Plot => ({
  id: `${letter}${n}`,
  label: `${letter}${n}`,
  status,
  row: letter,
  col: n,
});

const path = (id: string): Plot => ({ id, label: "—", status: "path" });
const spacer = (id: string): Plot => ({ id, label: "", status: "spacer" });

export const PLOTS: Plot[] = [
  // Row A — A1 already occupied (matches the photo's bottom-right grave)
  { ...row("A", 1, "occupied"), occupant: { nameInitials: "M. S.", passedYear: 2024 } },
  ...Array.from({ length: 9 }, (_, i) => row("A", i + 2)),

  ...Array.from({ length: 10 }, (_, i) => path(`PA${i + 1}`)),

  ...Array.from({ length: 10 }, (_, i) => row("B", i + 1)),
  ...Array.from({ length: 10 }, (_, i) => row("C", i + 1)),

  ...Array.from({ length: 10 }, (_, i) => path(`PB${i + 1}`)),

  ...Array.from({ length: 10 }, (_, i) => row("D", i + 1)),
  ...Array.from({ length: 10 }, (_, i) => row("E", i + 1)),

  row("F", 1),
  ...Array.from({ length: 9 }, (_, i) => spacer(`SF${i + 1}`)),
];

/**
 * Find groups of N adjacent available graves in the same row.
 * Returns up to `limit` candidate ID lists.
 */
export function findAdjacentGroups(plots: Plot[], n: number, limit = 6): string[][] {
  if (n < 2) return [];
  const byRow: Record<string, Plot[]> = {};
  plots.forEach((p) => {
    if (!p.row || typeof p.col !== "number") return;
    (byRow[p.row] ||= []).push(p);
  });

  const out: string[][] = [];
  for (const r of Object.values(byRow)) {
    const sorted = [...r].sort((a, b) => (a.col! - b.col!));
    for (let i = 0; i + n <= sorted.length; i++) {
      const group = sorted.slice(i, i + n);
      const allAvail = group.every((g) => g.status === "available");
      const contiguous = group.every(
        (g, idx) => idx === 0 || g.col! === group[idx - 1].col! + 1
      );
      if (allAvail && contiguous) {
        out.push(group.map((g) => g.id));
        if (out.length >= limit) return out;
      }
    }
  }
  return out;
}

export function formatCurrency(num: number) {
  return "$" + num.toLocaleString(undefined, { minimumFractionDigits: 0 });
}
