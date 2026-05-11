"use client";

import { useCallback, useState, useRef, useEffect } from "react";
import type { Plot } from "@/lib/plots";

interface Props {
  plots: Plot[];
  selectedIds: string[];
  onToggle: (plot: Plot) => void;
  /** Optional callback fired when the user opens the detail card for a plot */
  onFocusPlot?: (plot: Plot | null) => void;
}

/**
 * Accessible plot grid:
 *   - role="grid", arrow-key navigation between cells
 *   - aria-labels describe row/col/status/price
 *   - per-plot detail popover on hover/focus with row, Qibla orientation,
 *     and distance to nearest walkway
 */
export default function PlotGrid({
  plots,
  selectedIds,
  onToggle,
  onFocusPlot,
}: Props) {
  const [hoverId, setHoverId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleKey = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
      if (!containerRef.current) return;
      const buttons = Array.from(
        containerRef.current.querySelectorAll<HTMLButtonElement>(
          'button[data-plot="1"]:not([disabled])'
        )
      );
      const currentIdx = buttons.findIndex((b) => b === e.currentTarget);
      let nextIdx = currentIdx;
      if (e.key === "ArrowRight") nextIdx = Math.min(currentIdx + 1, buttons.length - 1);
      else if (e.key === "ArrowLeft") nextIdx = Math.max(currentIdx - 1, 0);
      else if (e.key === "ArrowDown") nextIdx = Math.min(currentIdx + 10, buttons.length - 1);
      else if (e.key === "ArrowUp") nextIdx = Math.max(currentIdx - 10, 0);
      else return;
      e.preventDefault();
      buttons[nextIdx]?.focus();
    },
    []
  );

  // Notify parent when hover changes (for syncing with AerialMap)
  useEffect(() => {
    const plot = hoverId ? plots.find((p) => p.id === hoverId) ?? null : null;
    onFocusPlot?.(plot);
  }, [hoverId, plots, onFocusPlot]);

  const cls = (plot: Plot) => {
    const base =
      "relative flex items-center justify-center h-9 rounded-md text-[10px] sm:text-[11px] transition-all focus-visible:z-10";
    if (plot.status === "available") {
      const sel = selectedIds.includes(plot.id);
      if (sel) {
        return (
          base +
          " border border-emerald-800 bg-emerald-700 text-white shadow-sm scale-[1.04] cursor-pointer plot-selected"
        );
      }
      return (
        base +
        " border border-emerald-400 bg-emerald-50 text-slate-900 cursor-pointer hover:bg-emerald-100 hover:border-emerald-600"
      );
    }
    if (plot.status === "held") {
      return base + " border border-amber-400 bg-amber-50 text-amber-800 cursor-not-allowed";
    }
    if (plot.status === "reserved") {
      return base + " border border-slate-300 bg-slate-100 text-slate-400 cursor-not-allowed";
    }
    if (plot.status === "occupied") {
      return base + " border border-rose-200 bg-rose-50 text-rose-500 cursor-not-allowed";
    }
    if (plot.status === "spacer") {
      return base + " invisible pointer-events-none";
    }
    return base + " border border-sky-200 bg-sky-50 text-slate-500 cursor-not-allowed";
  };

  const ariaForPlot = (plot: Plot) => {
    if (plot.status === "path") return "Walkway";
    if (plot.status === "spacer") return "";
    const sel = selectedIds.includes(plot.id);
    const loc = plot.row && plot.col ? `Row ${plot.row}, grave ${plot.col}.` : "";
    const status =
      plot.status === "available"
        ? sel
          ? "Selected. $6,000."
          : "Available. $6,000."
        : plot.status === "occupied"
        ? "Occupied."
        : plot.status === "held"
        ? "Soft-held by another family."
        : "Reserved.";
    return `${loc} ${status}`;
  };

  return (
    <div ref={containerRef} className="relative">
      <div
        role="grid"
        aria-label="Grave selector. Use arrow keys to navigate, enter to select."
        className="grid grid-cols-10 gap-1.5"
      >
        {plots.map((plot, idx) => (
          <button
            key={plot.id}
            data-plot="1"
            type="button"
            role="gridcell"
            aria-label={ariaForPlot(plot)}
            aria-pressed={plot.status === "available" ? selectedIds.includes(plot.id) : undefined}
            className={cls(plot)}
            onClick={() => plot.status === "available" && onToggle(plot)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                if (plot.status === "available") {
                  e.preventDefault();
                  onToggle(plot);
                }
              } else {
                handleKey(e, idx);
              }
            }}
            onMouseEnter={() => setHoverId(plot.id)}
            onMouseLeave={() => setHoverId(null)}
            onFocus={() => setHoverId(plot.id)}
            onBlur={() => setHoverId(null)}
            disabled={plot.status !== "available"}
          >
            {plot.label}

            {/* Tooltip / detail card */}
            {hoverId === plot.id && plot.status !== "spacer" && plot.status !== "path" && (
              <span
                role="tooltip"
                className="pointer-events-none absolute z-20 bottom-full left-1/2 -translate-x-1/2 mb-2 w-44 rounded-xl border border-slate-200 bg-white shadow-lg p-2 text-left text-[10px] text-slate-700"
              >
                <span className="block font-semibold text-slate-900 text-xs">
                  Grave {plot.id}
                </span>
                <span className="block text-slate-500">
                  Row {plot.row} · Position {plot.col}
                </span>
                <span className="block mt-1">
                  Orientation: facing Qibla (↗ E-NE)
                </span>
                {plot.status === "available" && (
                  <span className="block text-emerald-700 font-medium mt-1">
                    $6,000 · click to select
                  </span>
                )}
                {plot.status === "occupied" && (
                  <span className="block text-rose-600 mt-1">
                    Occupied · {plot.occupant?.nameInitials ?? ""}
                  </span>
                )}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
