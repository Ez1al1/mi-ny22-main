"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import type { Plot } from "@/lib/plots";
import { PRICE_PER_PLOT, formatCurrency } from "@/lib/plots";

interface Props {
  plots: Plot[];
  selectedIds: string[];
  onToggle: (plot: Plot) => void;
}

/* ── Geometry ──────────────────────────────────────────────────────── */

const VB_W = 1100;
const VB_H = 620;

const GRID_X = 110;   // left edge of first column
const GRID_Y = 130;   // top edge of first row
const CELL_W = 80;
const CELL_H = 56;
const COL_GAP = 8;
const ROW_GAP = 8;

const ROWS = ["A", "B", "C", "D", "E", "F"];

function positionFor(row: string, col: number) {
  const rowIdx = ROWS.indexOf(row);
  return {
    x: GRID_X + (col - 1) * (CELL_W + COL_GAP),
    y: GRID_Y + rowIdx * (CELL_H + ROW_GAP),
  };
}

/* ── Component ─────────────────────────────────────────────────────── */

/**
 * Visually rich cemetery plot selector.
 *
 * The flat 10-column button grid is replaced by an aerial SVG view with
 * dimensional plot rectangles, a stone perimeter, decorative trees, a
 * compass with Qibla arrow, and smooth glow/shadow effects on hover and
 * selection. The occupied grave is rendered as a floral mound that
 * matches the real photo.
 *
 * Keyboard navigation, ARIA, and tooltip behavior are all preserved.
 */
export default function CemeteryPlotMap({
  plots,
  selectedIds,
  onToggle,
}: Props) {
  const [hoverId, setHoverId] = useState<string | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Filter out anything non-grave (defensive — data should already be clean).
  const graves = useMemo(
    () => plots.filter((p) => p.row && typeof p.col === "number"),
    [plots]
  );

  const moveFocus = useCallback(
    (e: React.KeyboardEvent, current: Plot) => {
      const dir = e.key;
      const rowIdx = ROWS.indexOf(current.row);
      let nextRow = current.row;
      let nextCol = current.col;
      if (dir === "ArrowLeft") nextCol = Math.max(1, current.col - 1);
      else if (dir === "ArrowRight") nextCol = Math.min(10, current.col + 1);
      else if (dir === "ArrowUp")
        nextRow = ROWS[Math.max(0, rowIdx - 1)];
      else if (dir === "ArrowDown")
        nextRow = ROWS[Math.min(ROWS.length - 1, rowIdx + 1)];
      else return;

      e.preventDefault();
      // Find existing plot at that row/col, else nearest available
      const target =
        graves.find((p) => p.row === nextRow && p.col === nextCol) ??
        graves.find((p) => p.row === nextRow);
      if (target) {
        const node = wrapRef.current?.querySelector<HTMLElement>(
          `[data-plot-id="${target.id}"]`
        );
        node?.focus();
      }
    },
    [graves]
  );

  const hoveredPlot = hoverId ? graves.find((g) => g.id === hoverId) : null;

  return (
    <div
      ref={wrapRef}
      className="relative rounded-3xl overflow-hidden border border-emerald-900/30 shadow-[0_4px_24px_rgba(6,78,59,0.18)]"
    >
      <svg
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full h-auto"
        role="grid"
        aria-label="MI-NY cemetery section. Select an available grave."
      >
        <defs>
          {/* Grass gradient */}
          <linearGradient id="cm-grass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"  stopColor="#7c9760" />
            <stop offset="50%" stopColor="#6e8a55" />
            <stop offset="100%" stopColor="#5b7547" />
          </linearGradient>

          {/* Subtle grass speckle */}
          <pattern id="cm-speckle" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="transparent" />
            <circle cx="2" cy="2" r="0.7" fill="rgba(255,255,255,0.05)" />
            <circle cx="6" cy="5" r="0.6" fill="rgba(0,0,0,0.06)" />
            <circle cx="4" cy="7" r="0.5" fill="rgba(255,255,255,0.04)" />
          </pattern>

          {/* Available plot — pale sand */}
          <linearGradient id="cm-sand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"  stopColor="#efe7d0" />
            <stop offset="100%" stopColor="#d9cdaf" />
          </linearGradient>

          {/* Occupied dirt */}
          <pattern id="cm-dirt" width="10" height="10" patternUnits="userSpaceOnUse">
            <rect width="10" height="10" fill="#8a6e4a" />
            <circle cx="2" cy="3" r="0.7" fill="rgba(0,0,0,0.15)" />
            <circle cx="7" cy="6" r="0.6" fill="rgba(255,255,255,0.08)" />
            <circle cx="5" cy="9" r="0.6" fill="rgba(0,0,0,0.18)" />
          </pattern>

          {/* Stone for perimeter */}
          <linearGradient id="cm-stone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"  stopColor="#a9a499" />
            <stop offset="100%" stopColor="#827d72" />
          </linearGradient>

          {/* Selected glow */}
          <filter id="cm-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Soft drop shadow for dimensional plots */}
          <filter id="cm-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="1.2" />
            <feOffset dx="0" dy="1.5" result="o" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.35" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Selected gradient — Islamic emerald */}
          <linearGradient id="cm-selected" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"  stopColor="#10b981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>

          {/* Tree gradient */}
          <radialGradient id="cm-tree">
            <stop offset="0%" stopColor="#5e8a4a" />
            <stop offset="100%" stopColor="#33522a" />
          </radialGradient>
        </defs>

        {/* Ground */}
        <rect x="0" y="0" width={VB_W} height={VB_H} fill="url(#cm-grass)" />
        <rect x="0" y="0" width={VB_W} height={VB_H} fill="url(#cm-speckle)" />

        {/* Stone perimeter — top + bottom */}
        <g fill="url(#cm-stone)">
          <rect x="0" y="0" width={VB_W} height="22" />
          <rect x="0" y={VB_H - 22} width={VB_W} height="22" />
          {/* Stone block highlights */}
          <g fill="rgba(0,0,0,0.18)">
            {Array.from({ length: 24 }).map((_, i) => (
              <rect key={`tt${i}`} x={i * 46 + 2} y={2} width="42" height="2" />
            ))}
            {Array.from({ length: 24 }).map((_, i) => (
              <rect
                key={`bt${i}`}
                x={i * 46 + 2}
                y={VB_H - 4}
                width="42"
                height="2"
              />
            ))}
          </g>
        </g>

        {/* Decorative trees — left and right */}
        {[
          { cx: 50, cy: 320 },
          { cx: 1050, cy: 200 },
          { cx: 1050, cy: 460 },
        ].map((t, i) => (
          <g key={i} filter="url(#cm-shadow)">
            <ellipse cx={t.cx} cy={t.cy + 26} rx="22" ry="6" fill="rgba(0,0,0,0.25)" />
            <rect x={t.cx - 3} y={t.cy + 10} width="6" height="20" fill="#4b3a26" />
            <circle cx={t.cx} cy={t.cy} r="26" fill="url(#cm-tree)" />
            <circle cx={t.cx - 10} cy={t.cy - 6} r="14" fill="url(#cm-tree)" opacity="0.85" />
            <circle cx={t.cx + 10} cy={t.cy - 4} r="14" fill="url(#cm-tree)" opacity="0.85" />
          </g>
        ))}

        {/* Compass with Qibla arrow, top-left */}
        <g transform="translate(60, 70)">
          <circle r="34" fill="rgba(15, 23, 42, 0.55)" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          <text
            y="-12"
            textAnchor="middle"
            fontSize="10"
            fill="#fff"
            fontFamily="ui-sans-serif, system-ui"
            fontWeight="600"
          >
            N
          </text>
          <line x1="0" y1="-6" x2="0" y2="6" stroke="rgba(255,255,255,0.4)" />
          <line x1="-6" y1="0" x2="6" y2="0" stroke="rgba(255,255,255,0.4)" />
          {/* Qibla arrow — points ENE from NY */}
          <g transform="rotate(60)">
            <line x1="0" y1="0" x2="22" y2="0" stroke="#fcd34d" strokeWidth="2" />
            <polygon points="22,-4 30,0 22,4" fill="#fcd34d" />
          </g>
          <text
            y="22"
            textAnchor="middle"
            fontSize="8"
            fill="#fcd34d"
            fontFamily="ui-sans-serif, system-ui"
          >
            QIBLA
          </text>
        </g>

        {/* Title plaque */}
        <g transform="translate(550, 60)">
          <rect
            x="-160"
            y="-22"
            width="320"
            height="44"
            rx="22"
            fill="rgba(15, 23, 42, 0.55)"
            stroke="rgba(255,255,255,0.25)"
          />
          <text
            textAnchor="middle"
            y="-2"
            fontSize="11"
            fontFamily="ui-sans-serif, system-ui"
            fill="rgba(255,255,255,0.7)"
            letterSpacing="2"
          >
            MI-NY · SECTION A
          </text>
          <text
            textAnchor="middle"
            y="14"
            fontSize="14"
            fontFamily="Cormorant Garamond, ui-serif, Georgia, serif"
            fill="#fff"
            fontStyle="italic"
          >
            Roslyn Cemetery
          </text>
        </g>

        {/* Row labels (A–F) */}
        {ROWS.map((r, i) => (
          <text
            key={r}
            x={GRID_X - 18}
            y={GRID_Y + i * (CELL_H + ROW_GAP) + CELL_H / 2 + 4}
            fontSize="13"
            fontWeight="600"
            fill="rgba(255,255,255,0.75)"
            fontFamily="ui-sans-serif, system-ui"
            textAnchor="end"
          >
            {r}
          </text>
        ))}

        {/* Plots */}
        {graves.map((p) => {
          const { x, y } = positionFor(p.row, p.col);
          const sel = selectedIds.includes(p.id);
          const isHover = hoverId === p.id;
          const occupied = p.status === "occupied";
          const available = p.status === "available";

          // Fill chosen by state
          let fill: string;
          if (sel) fill = "url(#cm-selected)";
          else if (occupied) fill = "url(#cm-dirt)";
          else fill = "url(#cm-sand)";

          return (
            <g
              key={p.id}
              transform={
                sel
                  ? `translate(${x},${y}) translate(${CELL_W / 2},${CELL_H / 2}) scale(1.07) translate(${-CELL_W / 2},${-CELL_H / 2})`
                  : isHover && available
                  ? `translate(${x},${y}) translate(${CELL_W / 2},${CELL_H / 2}) scale(1.03) translate(${-CELL_W / 2},${-CELL_H / 2})`
                  : `translate(${x},${y})`
              }
              data-plot-id={p.id}
              tabIndex={available ? 0 : -1}
              role="gridcell"
              aria-label={
                occupied
                  ? `Row ${p.row}, grave ${p.col}. Occupied.`
                  : sel
                  ? `Row ${p.row}, grave ${p.col}. Selected. ${formatCurrency(PRICE_PER_PLOT)}.`
                  : `Row ${p.row}, grave ${p.col}. Available. ${formatCurrency(PRICE_PER_PLOT)}. Press enter to select.`
              }
              aria-pressed={available ? sel : undefined}
              onClick={() => available && onToggle(p)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  if (available) {
                    e.preventDefault();
                    onToggle(p);
                  }
                } else {
                  moveFocus(e, p);
                }
              }}
              onMouseEnter={() => setHoverId(p.id)}
              onMouseLeave={() => setHoverId((id) => (id === p.id ? null : id))}
              onFocus={() => setHoverId(p.id)}
              onBlur={() => setHoverId((id) => (id === p.id ? null : id))}
              style={{
                cursor: available ? "pointer" : "default",
                outline: "none",
                transition: "transform 220ms cubic-bezier(.2,.7,.2,1.2)",
              }}
              filter={sel ? "url(#cm-glow)" : "url(#cm-shadow)"}
            >
              {/* Plot rectangle */}
              <rect
                width={CELL_W}
                height={CELL_H}
                rx="6"
                fill={fill}
                stroke={
                  sel
                    ? "#065f46"
                    : occupied
                    ? "#5b4527"
                    : isHover
                    ? "#047857"
                    : "rgba(74,69,52,0.35)"
                }
                strokeWidth={sel ? 2 : 1}
              />

              {/* Label */}
              <text
                x={CELL_W / 2}
                y={CELL_H / 2 + 4}
                textAnchor="middle"
                fontSize="13"
                fontWeight="600"
                fontFamily="ui-sans-serif, system-ui"
                fill={
                  sel
                    ? "#ffffff"
                    : occupied
                    ? "rgba(255,255,255,0.85)"
                    : "#3f3a2a"
                }
              >
                {p.label}
              </text>

              {/* Occupied grave detail — small floral mound */}
              {occupied && (
                <g transform={`translate(${CELL_W - 16}, ${CELL_H - 14})`}>
                  <ellipse cx="0" cy="2" rx="10" ry="3" fill="rgba(0,0,0,0.35)" />
                  <circle cx="-4" cy="-2" r="3" fill="#f5eedb" />
                  <circle cx="0"  cy="-4" r="3" fill="#ffffff" />
                  <circle cx="4"  cy="-2" r="3" fill="#f5eedb" />
                  <circle cx="-2" cy="1"  r="2" fill="#b1331e" />
                  <circle cx="3"  cy="1"  r="2" fill="#b1331e" />
                  {/* tiny blue ribbon */}
                  <path d="M 6 -1 Q 11 1 14 -2 Q 11 4 6 3 Z" fill="#3672c4" opacity="0.85" />
                </g>
              )}

              {/* Soft selected indicator dot */}
              {sel && (
                <circle
                  cx={10}
                  cy={10}
                  r="3"
                  fill="#fff"
                  opacity="0.9"
                />
              )}
            </g>
          );
        })}

        {/* Legend strip at bottom */}
        <g transform={`translate(${VB_W / 2 - 215}, ${VB_H - 70})`}>
          <rect
            x="0"
            y="0"
            width="430"
            height="36"
            rx="18"
            fill="rgba(15, 23, 42, 0.55)"
            stroke="rgba(255,255,255,0.2)"
          />
          <g fontSize="10" fontFamily="ui-sans-serif, system-ui" fill="#fff">
            <g transform="translate(18, 18)">
              <rect width="14" height="10" rx="2" fill="url(#cm-sand)" stroke="rgba(74,69,52,0.5)" />
              <text x="20" y="9">Available · $6,000</text>
            </g>
            <g transform="translate(160, 18)">
              <rect width="14" height="10" rx="2" fill="url(#cm-selected)" />
              <text x="20" y="9">Selected</text>
            </g>
            <g transform="translate(260, 18)">
              <rect width="14" height="10" rx="2" fill="url(#cm-dirt)" />
              <text x="20" y="9">Occupied</text>
            </g>
            <g transform="translate(360, 18)">
              <text y="9">↗ Qibla orientation</text>
            </g>
          </g>
        </g>
      </svg>

      {/* Floating tooltip */}
      {hoveredPlot && (
        <FloatingTooltip plot={hoveredPlot} selected={selectedIds.includes(hoveredPlot.id)} />
      )}
    </div>
  );
}

/* ── Tooltip ───────────────────────────────────────────────────────── */

function FloatingTooltip({ plot, selected }: { plot: Plot; selected: boolean }) {
  const { x, y } = positionFor(plot.row, plot.col);
  // SVG coords → percentage-based positioning over the container
  const leftPct = ((x + CELL_W / 2) / VB_W) * 100;
  const topPct = (y / VB_H) * 100;

  const labelByStatus: Record<string, string> = {
    available: "Available",
    occupied:  "Occupied",
    reserved:  "Reserved",
    held:      "Held by another family",
  };

  return (
    <div
      role="tooltip"
      className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full transition-opacity"
      style={{
        left: `${leftPct}%`,
        top: `calc(${topPct}% - 6px)`,
      }}
    >
      <div className="rounded-xl bg-white shadow-xl border border-slate-200 px-3 py-2 text-[11px] text-slate-700 min-w-[150px]">
        <div className="font-display font-semibold text-slate-900 text-sm leading-tight">
          Grave {plot.id}
        </div>
        <div className="text-slate-500 mt-0.5">
          Row {plot.row} · Position {plot.col}
        </div>
        <div className="text-slate-500">Orientation: facing Qibla ↗</div>
        {plot.status === "available" ? (
          <div className="text-emerald-700 font-medium mt-1">
            {selected ? "Selected" : `${formatCurrency(PRICE_PER_PLOT)} · click to select`}
          </div>
        ) : (
          <div className="text-rose-700 font-medium mt-1">
            {labelByStatus[plot.status] ?? "Unavailable"}
            {plot.occupant?.nameInitials && <> · {plot.occupant.nameInitials}</>}
          </div>
        )}
      </div>
      {/* Tail */}
      <div className="mx-auto h-2 w-2 -mt-1 rotate-45 bg-white border-r border-b border-slate-200" />
    </div>
  );
}
