import Image from "next/image";

const INK = "#1E2330";
const FUR = "#FFF8EC";
const BLUSH = "#F6B8CB";

/**
 * The cat from the hero, peeking over the portrait's top-right edge.
 * Everything below y=70 (the card's edge) is clipped so the head sits behind the card,
 * and the paws are drawn last so they hook over it.
 */
function PeekingCat() {
  const face = { stroke: INK, strokeWidth: 2, strokeLinecap: "round", fill: "none" } as const;

  return (
    <svg
      viewBox="0 0 110 90"
      aria-hidden="true"
      // top = -(70/90 of the cat's height); the card is square, so % of width = % of height
      className="pointer-events-none absolute right-[7%] top-[-20.4%] w-[32%] overflow-visible"
    >
      <defs>
        <clipPath id="peeking-cat-above">
          <rect x="-20" y="-20" width="150" height="90" />
        </clipPath>
      </defs>
      <g clipPath="url(#peeking-cat-above)">
        <g transform="rotate(-8 52 70) translate(-78 -30)">
          <path
            stroke={INK}
            strokeWidth={2.5}
            strokeLinejoin="round"
            fill={FUR}
            d="M96 96 C90 76 91 56 95 36 L113 49 C125 45 139 45 151 49 L167 35 C173 55 173 77 166 96 C150 106 112 106 96 96 Z"
          />
          <path fill={BLUSH} opacity={0.9} d="M104 50 L99 42 L100 56 Z M161 44 L156 52 L162 56 Z" />
          <circle cx="114" cy="72" r="3.4" fill={INK} />
          <circle cx="140" cy="72" r="3.4" fill={INK} />
          <circle cx="115.3" cy="70.6" r="1.2" fill="#fff" />
          <circle cx="141.3" cy="70.6" r="1.2" fill="#fff" />
          <ellipse cx="106" cy="80" rx="5" ry="3" fill={BLUSH} />
          <ellipse cx="149" cy="80" rx="5" ry="3" fill={BLUSH} />
          <path {...face} d="M119 81 q4 5 8 0 q4 5 8 0" />
          <path {...face} d="M157 77 L168 75 M157 83 L168 85" />
        </g>
      </g>
      <g stroke={INK} strokeWidth={2.4} strokeLinecap="round" fill={FUR}>
        <path d="M20 76 C20 61 46 61 46 76 Z" />
        <path d="M64 76 C64 61 90 61 90 76 Z" />
        <path fill="none" strokeWidth={1.5} d="M29 70 v3 M37 70 v3 M73 70 v3 M81 70 v3" />
      </g>
    </svg>
  );
}

/** Portrait cutout on the rose tint from the research case study, with the cat peeking over. */
export function Portrait({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-square ${className}`}>
      <div className="absolute inset-0 overflow-hidden rounded-[2rem] border border-[#A3365A]/15 bg-[#FADDE6]">
        <Image
          src="/images/about/summer-portrait.png"
          alt="Portrait of Summer"
          width={1917}
          height={2000}
          sizes="(min-width: 768px) 340px, 80vw"
          priority
          className="absolute left-[2.1%] top-0 h-full w-[95.85%]"
        />
      </div>
      <PeekingCat />
    </div>
  );
}
