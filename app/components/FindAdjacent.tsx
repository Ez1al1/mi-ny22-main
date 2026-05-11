"use client";

import { useMemo, useState } from "react";
import { findAdjacentGroups, type Plot } from "@/lib/plots";

interface Props {
  plots: Plot[];
  onPickGroup: (ids: string[]) => void;
}

/**
 * Helps families plan for spouses, parents, or multi-generation sections.
 * Picks contiguous available graves in the same row.
 */
export default function FindAdjacent({ plots, onPickGroup }: Props) {
  const [size, setSize] = useState(2);

  const groups = useMemo(
    () => findAdjacentGroups(plots, size, 4),
    [plots, size]
  );

  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 text-xs">
      <div className="flex items-start justify-between gap-3 mb-2">
        <div>
          <div className="font-semibold text-slate-900">
            Need adjacent graves for family?
          </div>
          <p className="text-[11px] text-slate-600 mt-0.5">
            Common for spouses, parents, and multi-generation sections. We'll
            find contiguous options in the same row.
          </p>
        </div>
        <div className="flex items-center gap-1 shrink-0" role="radiogroup" aria-label="Number of adjacent graves">
          {[2, 3, 4].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={size === n}
              onClick={() => setSize(n)}
              className={
                "h-7 w-7 rounded-full text-xs font-semibold transition " +
                (size === n
                  ? "bg-emerald-700 text-white"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-emerald-500")
              }
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {groups.length === 0 ? (
        <p className="text-[11px] text-slate-600 italic">
          No {size}-grave contiguous group is currently available. Try a smaller
          group or contact us — we can help arrange a workaround.
        </p>
      ) : (
        <ul className="space-y-1.5">
          {groups.map((g, i) => (
            <li
              key={g.join(",")}
              className="flex items-center justify-between bg-white border border-emerald-200 rounded-xl px-3 py-1.5"
            >
              <div>
                <span className="font-semibold text-slate-900">Option {i + 1}:</span>{" "}
                <span className="text-slate-700">{g.join(" · ")}</span>
              </div>
              <button
                type="button"
                onClick={() => onPickGroup(g)}
                className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-emerald-700 text-white hover:bg-emerald-800"
              >
                Select group
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
