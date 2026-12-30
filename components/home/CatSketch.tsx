/**
 * A cat typing on a laptop. On hover or keyboard focus it looks up, waves and says hi.
 * The animation styles live in globals.css under "Hero cat".
 * The outline stays dark in both themes so the face reads on the cream fur.
 */
const INK = "#1E2330";
const FUR = "#FFF8EC";

export function CatSketch({ className = "" }: { className?: string }) {
  const ink = { stroke: INK, strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

  return (
    <span
      tabIndex={0}
      className={`hero-cat inline-block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
    >
      <svg
        viewBox="0 0 200 150"
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="A cat typing on a laptop that waves hi"
      >
        {/* Speech bubble */}
        <g className="hero-cat-bubble">
          <rect x="150" y="2" width="44" height="26" rx="13" className="fill-primary" />
          <text
            x="172"
            y="20"
            textAnchor="middle"
            fontWeight={600}
            fontSize={13}
            className="fill-primary-foreground font-sans"
          >
            hi!
          </text>
        </g>

        {/* Body */}
        <path {...ink} fill={FUR} d="M100 98 C97 116 97 130 99 140 H163 C165 126 165 112 162 98 Z" />

        {/* Waving arm, hidden until hover */}
        <g className="hero-cat-arm">
          <path d="M156 118 Q180 100 190 64" fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" />
          <path d="M156 118 Q180 100 190 64" fill="none" stroke={FUR} strokeWidth={12} strokeLinecap="round" />
          <path d="M186 62 v5 M192 63 v5" stroke={INK} strokeWidth={2} strokeLinecap="round" />
        </g>

        {/* Head */}
        <g className="hero-cat-head">
          <path
            {...ink}
            fill={FUR}
            d="M96 96 C90 76 91 56 95 36 L113 49 C125 45 139 45 151 49 L167 35 C173 55 173 77 166 96 C150 106 112 106 96 96 Z"
          />
          <g className="hero-cat-eyes">
            <circle cx="117" cy="72" r="3.4" fill={INK} />
            <circle cx="143" cy="72" r="3.4" fill={INK} />
            <path {...ink} strokeWidth={2} fill="none" d="M122 82 q4 5 8 0 q4 5 8 0" />
          </g>
          <path {...ink} strokeWidth={2} fill="none" d="M157 78 L168 76 M157 84 L168 86" />
        </g>

        {/* Typing paw, hidden while waving */}
        <ellipse className="hero-cat-paw" {...ink} fill={FUR} cx="116" cy="128" rx="9" ry="6.5" />

        {/* Laptop */}
        <path {...ink} fill="#B9BDC6" d="M26 82 L104 74 C108 74 110 76 110 80 L112 134 H36 C32 134 30 132 30 128 Z" />
        <path fill="#EEF0F4" d="M62 102 c4 -6 14 -6 18 0 l6 -4 v10 l-6 -4 c-4 6 -14 6 -18 0 Z" />
        <path {...ink} d="M30 134 H138" />

        {/* Table */}
        <path d="M8 140 H192" className="stroke-foreground" strokeWidth={2.5} strokeLinecap="round" />
      </svg>
    </span>
  );
}
