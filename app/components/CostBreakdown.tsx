"use client";

import {
  PRICE_PER_PLOT,
  OPENING_PRICE,
  HEADSTONE_PRICE,
  LIFETIME_CARE_FEE,
  FUNERAL_SERVICES_FEE,
  TOTAL_ALL_IN_PER_GRAVE,
  formatCurrency,
} from "@/lib/plots";

interface Segment {
  key: string;
  label: string;
  shortLabel: string;
  amount: number;
  /** Tailwind classes for the segment fill + the card accent */
  fill: string;
  cardAccent: string;
  whenDue: "At reservation" | "At time of burial" | "Pay now or at burial";
  desc: string;
}

const SEGMENTS: Segment[] = [
  {
    key: "plot",
    label: "Grave plot",
    shortLabel: "Plot",
    amount: PRICE_PER_PLOT,
    fill: "bg-emerald-700",
    cardAccent: "border-emerald-300 bg-emerald-50/60",
    whenDue: "At reservation",
    desc: "Permanent allocation in the MI-NY Muslim section.",
  },
  {
    key: "opening",
    label: "Burial / opening services",
    shortLabel: "Burial",
    amount: OPENING_PRICE,
    fill: "bg-emerald-500",
    cardAccent: "border-slate-200 bg-white",
    whenDue: "At time of burial",
    desc: "Grave opening & closing. Single or double depth.",
  },
  {
    key: "headstone",
    label: "Standard headstone",
    shortLabel: "Headstone",
    amount: HEADSTONE_PRICE,
    fill: "bg-emerald-400",
    cardAccent: "border-slate-200 bg-white",
    whenDue: "Pay now or at burial",
    desc: "Foundation + up to 90 characters of inscription.",
  },
  {
    key: "care",
    label: "Lifetime care",
    shortLabel: "Care",
    amount: LIFETIME_CARE_FEE,
    fill: "bg-amber-400",
    cardAccent: "border-slate-200 bg-white",
    whenDue: "Pay now or at burial",
    desc: "Landscaping & upkeep in perpetuity.",
  },
  {
    key: "funeral",
    label: "Funeral services package",
    shortLabel: "Funeral",
    amount: FUNERAL_SERVICES_FEE,
    fill: "bg-amber-600",
    cardAccent: "border-slate-200 bg-white",
    whenDue: "At time of burial",
    desc: "Ghusl, transport, imam, paperwork — through partners.",
  },
];

/**
 * Visual explainer of the full burial-cost trajectory.
 * Stacked horizontal bar broken into 5 weighted segments + a card grid
 * underneath showing each component's amount and when it's due.
 *
 * Props let it adapt:
 *   - `numGraves` multiplies each amount (defaults to 1 = sticker price)
 *   - `compact` renders without the card grid (for the purchase agreement
 *     sidebar where space is limited)
 */
export default function CostBreakdown({
  numGraves = 1,
  compact = false,
}: {
  numGraves?: number;
  compact?: boolean;
}) {
  const n = Math.max(numGraves, 1);
  const segments = SEGMENTS.map((s) => ({ ...s, scaledAmount: s.amount * n }));
  const totalScaled = TOTAL_ALL_IN_PER_GRAVE * n;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="px-5 sm:px-6 pt-5 pb-3 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
            All-in burial cost
          </p>
          <h3 className="font-display text-xl sm:text-2xl text-slate-900 mt-0.5">
            {formatCurrency(totalScaled)}{" "}
            <span className="text-base text-slate-500 font-sans font-normal">
              {n > 1 ? `for ${n} graves` : "per grave, complete"}
            </span>
          </h3>
        </div>
        <p className="text-xs text-slate-500 max-w-sm sm:text-right">
          Only the grave plot is required at reservation. Everything else can
          be paid upfront or at the time of burial.
        </p>
      </div>

      {/* Stacked bar */}
      <div className="px-5 sm:px-6">
        <div className="relative h-9 rounded-xl overflow-hidden flex shadow-inner bg-slate-100">
          {segments.map((s) => (
            <div
              key={s.key}
              className={s.fill + " relative group transition-all"}
              style={{
                width: `${(s.amount / TOTAL_ALL_IN_PER_GRAVE) * 100}%`,
              }}
              title={`${s.label}: ${formatCurrency(s.scaledAmount)}`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center text-[10px] font-semibold text-white/95 px-1 truncate"
              >
                {s.shortLabel}
              </span>
            </div>
          ))}
        </div>

        {/* Axis labels — start & end markers */}
        <div className="flex items-center justify-between mt-1.5 text-[10px] text-slate-500">
          <span className="font-semibold text-emerald-700">
            {formatCurrency(PRICE_PER_PLOT * n)} due now
          </span>
          <span>
            {formatCurrency(
              (OPENING_PRICE + HEADSTONE_PRICE + LIFETIME_CARE_FEE + FUNERAL_SERVICES_FEE) *
                n
            )}{" "}
            deferrable
          </span>
        </div>
      </div>

      {!compact && (
        <div className="px-5 sm:px-6 py-5 grid sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {segments.map((s) => (
            <div
              key={s.key}
              className={
                "rounded-xl border p-3 flex flex-col gap-1 " + s.cardAccent
              }
            >
              <div className="flex items-center gap-1.5">
                <span className={"inline-block w-2 h-2 rounded-sm " + s.fill} />
                <div className="text-xs font-semibold text-slate-900">
                  {s.label}
                </div>
              </div>
              <div className="font-display text-lg text-slate-900 leading-none">
                {formatCurrency(s.scaledAmount)}
                {n > 1 && (
                  <span className="text-[10px] text-slate-500 font-sans font-normal ml-1">
                    ({n} × ${s.amount.toLocaleString()})
                  </span>
                )}
              </div>
              <div className="text-[10px] uppercase tracking-wider mt-1">
                <span
                  className={
                    "inline-flex items-center px-2 py-0.5 rounded-full border " +
                    (s.whenDue === "At reservation"
                      ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                      : s.whenDue === "Pay now or at burial"
                      ? "bg-amber-50 text-amber-800 border-amber-200"
                      : "bg-slate-50 text-slate-600 border-slate-200")
                  }
                >
                  {s.whenDue}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="px-5 sm:px-6 py-3 border-t border-slate-100 bg-slate-50 text-[11px] text-slate-600 leading-relaxed">
        <span className="font-semibold text-slate-800">How payment works:</span>{" "}
        Reserve a grave today for {formatCurrency(PRICE_PER_PLOT * n)}. Burial,
        headstone, lifetime care, and funeral services can be pre-paid at any
        time, or settled when burial is needed. Interest-free plans are
        available for 2+ graves.
      </div>
    </div>
  );
}
