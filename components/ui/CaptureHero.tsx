import { CoolerDoor, MARIGOLD, Product, type Color, type Shape } from "@/components/ui/CoolerDoor";

/**
 * Hero scene: hands hold a tablet up to a wall of coolers, with the recognized products
 * floating on either side. Abstract, unbranded and not a real screen.
 */
const SKIN = "#E0A07E";
const SKIN_SHADE = "#C6815F";
const INK = "#22303F";
const DOOR_SCALE = 0.8;

// Five doors, with the middle one centered behind the tablet
const WALL = [-2, -1, 0, 1, 2].map((i) => 800 - 176 + i * 372);

function Wall() {
  return (
    <>
      {WALL.map((x) => (
        <g key={x} transform={`translate(${x} -92) scale(${DOOR_SCALE})`}>
          <CoolerDoor />
        </g>
      ))}
    </>
  );
}

function Recognized({ x, y, shape, color, label }: { x: number; y: number; shape: Shape; color: Color; label: Color }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="290" height="124" rx="20" fill="#fff" filter="url(#hero-shadow)" />
      <rect x="16" y="16" width="92" height="92" rx="13" fill="#DCEBF5" />
      <Product shape={shape} x={62} y={shape === "bottle" ? 101 : 96} color={color} label={label} scale={shape === "bottle" ? 0.68 : 0.82} />
      <rect x="128" y="44" width="88" height="13" rx="6.5" fill="#0F5D8A" />
      <rect x="128" y="70" width="58" height="10" rx="5" fill="#CFE2EE" />
      <circle cx="254" cy="62" r="18" fill="#0F5D8A" />
      <path d="M246 62l6 6 10-12" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

// Staggered on both sides of the tablet, with a different product on each card
const RESULTS: { x: number; y: number; shape: Shape; color: Color; label: Color }[] = [
  { x: 142, y: 86, shape: "can", color: "mid", label: "pale" },
  { x: 94, y: 234, shape: "bottle", color: "soft", label: "pale" },
  { x: 142, y: 382, shape: "can", color: "sky", label: "deep" },
  { x: 1168, y: 86, shape: "bottle", color: "mid", label: "sky" },
  { x: 1216, y: 234, shape: "can", color: "deep", label: "sky" },
  { x: 1168, y: 382, shape: "bottle", color: "deep", label: "pale" },
];

/** Forearm and palm sit behind the tablet; the thumb wraps over its edge. */
function Hand({ part }: { part: "back" | "front" }) {
  return part === "back" ? (
    <>
      <path d="M452 760L548 566" stroke={SKIN} strokeWidth="76" strokeLinecap="round" />
      <path d="M418 830L478 708" stroke="#1F78AD" strokeWidth="112" strokeLinecap="butt" />
      <path d="M431 683L529 731" stroke="#14608E" strokeWidth="9" strokeLinecap="round" />
      <path fill={SKIN} d="M510 560C506 500 528 440 566 418C592 404 612 420 612 448V620H548C526 612 512 592 510 560Z" />
    </>
  ) : (
    <>
      <path fill={SKIN} d="M512 556C520 520 548 506 574 486C594 470 610 448 626 446C644 446 648 464 640 480C624 512 604 534 590 562C576 592 540 606 522 592C512 584 510 570 512 556Z" />
      <path d="M616 466C622 458 630 456 635 460" fill="none" stroke={SKIN_SHADE} strokeWidth="3.5" strokeLinecap="round" />
    </>
  );
}

function Hands({ part }: { part: "back" | "front" }) {
  return (
    <>
      <Hand part={part} />
      <g transform="translate(1600 0) scale(-1 1)">
        <Hand part={part} />
      </g>
    </>
  );
}

export function CaptureHero() {
  return (
    <svg
      viewBox="0 0 1600 720"
      className="block h-auto w-full rounded-[2rem] bg-[#E3EAF2] dark:bg-[#33455C]"
      role="img"
      aria-label="Hands hold a tablet up to a row of store coolers. The screen shows one door with a strip of the previous photo laid over it. Recognized products float on either side, each with a check mark."
    >
      <defs>
        <filter id="hero-shadow" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#0F4C70" floodOpacity=".2" />
        </filter>
        <clipPath id="hero-screen">
          <rect x="604" y="74" width="392" height="524" rx="16" />
        </clipPath>
      </defs>
      <g opacity=".3">
        <Wall />
      </g>

      <Hands part="back" />
      <g>
        <rect x="582" y="52" width="436" height="568" rx="36" fill={INK} filter="url(#hero-shadow)" />
        <g clipPath="url(#hero-screen)">
          <rect x="604" y="74" width="392" height="524" fill="#9FB3C6" />
          <Wall />
          <rect x="604" y="74" width="392" height="150" fill={MARIGOLD} opacity=".55" />
          <path d="M604 224H996" stroke="#C47A10" strokeWidth="5" strokeDasharray="16 12" />
          <rect x="604" y="516" width="392" height="82" fill={INK} opacity=".92" />
          <circle cx="800" cy="557" r="26" fill="none" stroke="#fff" strokeWidth="5" />
          <circle cx="800" cy="557" r="17.5" fill="#fff" />
        </g>
      </g>
      <Hands part="front" />

      {RESULTS.map((result) => (
        <Recognized key={`${result.x}-${result.y}`} {...result} />
      ))}
    </svg>
  );
}
