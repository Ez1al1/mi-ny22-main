"use client";

import Link from "next/link";
import { formatCurrency } from "@/lib/plots";

interface Props {
  selectedIds: string[];
  /** Amount the user actually pays at reservation today. */
  dueToday: number;
  /** Sticker price for grave + all services, for clarity. */
  totalAllIn: number;
  reviewHref: string;
}

/**
 * Sticky bottom bar that keeps the user oriented:
 *   - "Due today" — what they actually pay at reservation
 *   - "All-in $X,XXX" — the full eventual cost, so it's never a surprise
 */
export default function StickyCart({
  selectedIds,
  dueToday,
  totalAllIn,
  reviewHref,
}: Props) {
  const empty = selectedIds.length === 0;
  return (
    <div
      role="region"
      aria-label="Selection summary"
      className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-slate-200 shadow-[0_-2px_16px_rgba(0,0,0,0.06)] safe-bottom"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[11px] text-slate-500 leading-tight">
            {empty ? (
              "No graves selected yet"
            ) : (
              <>
                {selectedIds.length}{" "}
                {selectedIds.length === 1 ? "grave" : "graves"} ·{" "}
                <span className="text-slate-700">
                  {selectedIds.slice(0, 4).join(", ")}
                </span>
                {selectedIds.length > 4 && (
                  <span>, +{selectedIds.length - 4} more</span>
                )}
              </>
            )}
          </div>
          <div className="flex items-baseline gap-2 leading-tight">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider">
              Due today
            </span>
            <span className="text-base sm:text-lg font-semibold text-emerald-700 font-display">
              {formatCurrency(dueToday)}
            </span>
            {!empty && (
              <span className="text-[11px] text-slate-500 font-sans hidden sm:inline">
                · all-in {formatCurrency(totalAllIn)}
              </span>
            )}
          </div>
        </div>

        <Link
          href={empty ? "#plots" : reviewHref}
          aria-disabled={empty}
          className={
            "shrink-0 inline-flex items-center gap-1 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-sm transition " +
            (empty
              ? "bg-slate-200 text-slate-500 pointer-events-none"
              : "bg-emerald-700 text-white hover:bg-emerald-800")
          }
        >
          {empty ? "Select a grave" : "Review agreement"}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
