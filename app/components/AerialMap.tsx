"use client";

/**
 * SVG illustration of the MI-NY allotted section.
 * The aerial photo provided is dim and partially empty (one grave on the bottom right).
 * This illustration serves as a clean, dignified diagrammatic substitute that:
 *   - shows the field, walkways, perimeter wall, and one existing grave
 *   - upgrades gracefully when a real aerial is dropped at /public/aerial.jpg
 *
 * Highlighted plots can be passed in to "preview" a user's selection on the map.
 */
export default function AerialMap({
  highlightedIds = [],
  className = "",
}: {
  highlightedIds?: string[];
  className?: string;
}) {
  // Try to use a real aerial if present; otherwise fall back to the SVG.
  return (
    <div className={"relative rounded-2xl overflow-hidden bg-emerald-900 " + className}>
      {/* Real aerial layer — drop /public/aerial.jpg to enable */}
      <picture>
        <source srcSet="/aerial.jpg" type="image/jpeg" />
        <img
          src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E"
          alt=""
          aria-hidden="true"
          className="hidden"
        />
      </picture>

      <svg
        viewBox="0 0 800 480"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        role="img"
        aria-label="Aerial diagram of MI-NY Muslim section at Roslyn Cemetery, with one existing grave on the lower right."
      >
        <defs>
          <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"  stopColor="#7a8f5a" />
            <stop offset="60%" stopColor="#6b8350" />
            <stop offset="100%" stopColor="#5d7848" />
          </linearGradient>

          <pattern id="grassDots" width="6" height="6" patternUnits="userSpaceOnUse">
            <rect width="6" height="6" fill="transparent" />
            <circle cx="1" cy="1" r="0.5" fill="rgba(255,255,255,0.06)" />
            <circle cx="4" cy="3" r="0.5" fill="rgba(0,0,0,0.06)" />
          </pattern>

          <pattern id="dirt" width="10" height="10" patternUnits="userSpaceOnUse">
            <rect width="10" height="10" fill="#8a6e4a" />
            <circle cx="2" cy="3" r="0.7" fill="rgba(0,0,0,0.15)" />
            <circle cx="7" cy="6" r="0.6" fill="rgba(255,255,255,0.08)" />
          </pattern>

          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
            <feOffset dx="0" dy="2" result="off" />
            <feComponentTransfer><feFuncA type="linear" slope="0.5" /></feComponentTransfer>
            <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Field background */}
        <rect x="0" y="0" width="800" height="480" fill="url(#grass)" />
        <rect x="0" y="0" width="800" height="480" fill="url(#grassDots)" />

        {/* Perimeter stone wall (top) */}
        <rect x="0" y="0" width="800" height="18" fill="#9a988e" />
        <rect x="0" y="0" width="800" height="18" fill="url(#grassDots)" opacity="0.3" />
        <g fill="#7d7b71">
          {Array.from({ length: 18 }).map((_, i) => (
            <rect key={i} x={i * 45} y={2} width="42" height="14" rx="2" />
          ))}
        </g>

        {/* Inner perimeter (right side wall) */}
        <rect x="780" y="0" width="20" height="480" fill="#9a988e" opacity="0.6" />

        {/* Horizontal walkway (between row A and row B/C) */}
        <rect x="20" y="350" width="740" height="22" fill="#b8a988" opacity="0.5" />

        {/* Vertical accent walkway near right edge */}
        <rect x="640" y="40" width="14" height="330" fill="#b8a988" opacity="0.35" />

        {/* Plot grid markers — light boxes representing planned graves */}
        {/* Rows A (top) through F (bottom), 10 per row, behind the existing grave */}
        {(() => {
          const cells: React.ReactNode[] = [];
          const rows = ["A", "B", "C", "D", "E"];
          const startY = 40;
          const rowH = 52;
          rows.forEach((r, ri) => {
            for (let c = 1; c <= 10; c++) {
              const x = 60 + (c - 1) * 60;
              const y = startY + ri * rowH;
              const id = `${r}${c}`;
              const isHighlighted = highlightedIds.includes(id);
              const isOccupied = id === "A1";
              cells.push(
                <g key={id} opacity={isOccupied ? 1 : 0.55}>
                  <rect
                    x={x}
                    y={y}
                    width="48"
                    height="36"
                    rx="3"
                    fill={
                      isOccupied
                        ? "url(#dirt)"
                        : isHighlighted
                        ? "#10b981"
                        : "rgba(255,255,255,0.18)"
                    }
                    stroke={isHighlighted ? "#047857" : "rgba(255,255,255,0.25)"}
                    strokeWidth={isHighlighted ? 2 : 1}
                  />
                </g>
              );
            }
          });
          return cells;
        })()}

        {/* The existing grave on the bottom right (matches photo): floral arrangement */}
        <g transform="translate(680, 380)" filter="url(#softShadow)">
          {/* dirt mound base */}
          <ellipse cx="40" cy="32" rx="55" ry="28" fill="url(#dirt)" />
          {/* white border stones */}
          <g fill="#d6cdb5">
            {[-50, -35, -20, -5, 10, 25, 40, 55, 70, 85].map((dx) => (
              <circle key={dx} cx={40 + dx * 0.55} cy={56} r="3" />
            ))}
          </g>
          {/* small headstone */}
          <rect x="32" y="6" width="16" height="22" rx="2" fill="#cdc8b5" />
          {/* florals (white + red roses with blue ribbon) */}
          <g>
            <circle cx="20" cy="22" r="6" fill="#f4eedb" />
            <circle cx="30" cy="14" r="5" fill="#ffffff" />
            <circle cx="40" cy="20" r="6" fill="#ffffff" />
            <circle cx="50" cy="16" r="5" fill="#f4eedb" />
            <circle cx="60" cy="22" r="6" fill="#ffffff" />
            <circle cx="25" cy="32" r="5" fill="#b1331e" />
            <circle cx="55" cy="32" r="5" fill="#b1331e" />
            {/* blue ribbon trailing right */}
            <path
              d="M 62 24 Q 80 30 96 22 Q 88 36 70 36 Z"
              fill="#3672c4"
              opacity="0.85"
            />
          </g>
        </g>

        {/* Compass indicator showing Qibla direction (towards Makkah, roughly E from NY) */}
        <g transform="translate(28, 36)">
          <circle r="22" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.5)" />
          <text
            y="-2"
            textAnchor="middle"
            fontSize="9"
            fill="#fff"
            fontFamily="ui-sans-serif, system-ui"
          >
            N
          </text>
          <text
            y="14"
            textAnchor="middle"
            fontSize="7"
            fill="#fde68a"
            fontFamily="ui-sans-serif, system-ui"
          >
            ↗ Qibla
          </text>
        </g>

        {/* Legend, bottom-left */}
        <g transform="translate(20, 440)">
          <rect width="225" height="30" rx="6" fill="rgba(0,0,0,0.35)" />
          <g fontFamily="ui-sans-serif, system-ui" fontSize="9" fill="#fff">
            <rect x="8"  y="10" width="10" height="10" rx="2" fill="rgba(255,255,255,0.4)" />
            <text x="22" y="19">Available</text>
            <rect x="78" y="10" width="10" height="10" rx="2" fill="url(#dirt)" />
            <text x="92" y="19">Occupied</text>
            <rect x="148" y="10" width="10" height="10" rx="2" fill="#10b981" />
            <text x="162" y="19">Selected</text>
          </g>
        </g>
      </svg>
    </div>
  );
}
