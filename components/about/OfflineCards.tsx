/**
 * "When I'm not designing" cards: line drawings in the same style as the hero device sketch,
 * with blue accents and a soft blue tint for depth.
 */
const line = "fill-background stroke-foreground/80";
const soft = "fill-none stroke-foreground/35";
const tint = "fill-primary/15 stroke-foreground/80";
const accent = "fill-primary stroke-none";

function Controller() {
  return (
    <svg viewBox="0 0 130 96" aria-hidden="true" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <path className={tint} d="M30 22 C30 15 36 12 44 13 L50 16 C46 19 40 20 34 22 Z" />
      <path className={tint} d="M100 22 C100 15 94 12 86 13 L80 16 C84 19 90 20 96 22 Z" />
      <path
        className={line}
        d="M35 24 C45 18 85 18 95 24 C109 26 117 44 121 66 C124 82 115 90 105 84 C97 79 93 70 85 68 H45 C37 70 33 79 25 84 C15 90 6 82 9 66 C13 44 21 26 35 24 Z"
      />
      <path className={soft} d="M16 74 C18 62 21 52 25 44 M114 74 C112 62 109 52 105 44" />
      <circle className={tint} cx="40" cy="42" r="8.5" />
      <circle className={line} cx="40" cy="42" r="4.5" />
      <circle className={tint} cx="78" cy="59" r="7.5" />
      <circle className={line} cx="78" cy="59" r="3.8" />
      <rect className={tint} x="47" y="51" width="12" height="4.5" rx="1.5" />
      <rect className={tint} x="50.75" y="47.25" width="4.5" height="12" rx="1.5" />
      <circle className={soft} cx="65" cy="31" r="6" />
      <circle className={accent} cx="65" cy="31" r="3.6" />
      <path className={line} strokeWidth={3} d="M56 42 h4 M70 42 h4" />
      <circle className={line} cx="91" cy="34" r="3.6" />
      <circle className={line} cx="91" cy="52" r="3.6" />
      <circle className={line} cx="82" cy="43" r="3.6" />
      <circle className={accent} cx="100" cy="43" r="3.6" />
      <path className="fill-none stroke-primary" d="M114 10 v8 M110 14 h8" />
      <circle className={accent} cx="18" cy="14" r="1.8" />
    </svg>
  );
}

function Book() {
  return (
    <svg viewBox="0 0 150 96" aria-hidden="true" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <path className={tint} d="M8 26 V82 C28 78 48 79 62 86 C76 79 96 78 116 82 V26" />
      <path className={line} d="M62 26 C48 17 28 16 12 20 V78 C28 74 48 75 62 82 Z" />
      <path className={line} d="M62 26 C76 17 96 16 112 20 V78 C96 74 76 75 62 82 Z" />
      <path className={soft} d="M14 80 C30 76 48 77 62 84 C76 77 94 76 110 80" />
      <path
        className={soft}
        d="M21 34 C32 32 44 33 53 37 M21 45 C32 43 44 44 53 48 M21 56 C32 54 44 55 53 59 M21 67 C30 65 38 66 44 68 M71 37 C80 33 92 32 103 34 M71 48 C80 44 92 43 103 45 M71 59 C80 55 92 54 103 56"
      />
      <path className={accent} d="M90 18 V44 L95 39 L100 44 V17 Z" />
      {/* Mug */}
      <g transform="translate(8 0)">
        <path className={tint} d="M118 62 H136 V80 C136 85 132 88 127 88 C122 88 118 85 118 80 Z" />
        <path className="fill-none stroke-foreground/80" d="M136 66 C141 66 141 76 136 76" />
        <path className={soft} d="M123 56 C121 52 125 50 123 46 M131 56 C129 52 133 50 131 46" />
      </g>
    </svg>
  );
}

function Plane() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <path className={tint} d="M78 76 C78 71 84 69 88 72 C90 67 98 67 100 72 C104 71 108 74 106 78 H80 C78 78 78 77 78 76 Z" />
      <path className={soft} strokeDasharray="3 6" d="M4 78 C20 76 30 66 40 62" />
      <path className={line} d="M50 46 L34 22 H44 L66 46" />
      <path className={line} d="M22 48 C22 43 27 40 34 40 H92 C104 40 113 44 116 48 C113 52 104 56 92 56 H34 C27 56 22 53 22 48 Z" />
      <path className={line} d="M58 52 L42 76 H53 L76 52" />
      <path className={line} d="M26 40 L20 28 H28 L38 40" />
      <path className={soft} strokeWidth={4} d="M70 45 h0 M78 45 h0 M86 45 h0 M94 45 h0" />
      <path className={accent} d="M104 44 C108 44 112 46 114 48 H104 Z" />
    </svg>
  );
}

const items = [
  {
    title: "Gaming",
    art: <Controller />,
    text: (
      <>
        In my downtime you can find me back online gaming. I&apos;m currently playing{" "}
        <strong className="font-semibold text-foreground">GTA VI</strong> and{" "}
        <strong className="font-semibold text-foreground">Fortnite</strong>.
      </>
    ),
  },
  {
    title: "Reading",
    art: <Book />,
    text: (
      <>
        When I&apos;m offline, you can find me snuggled up with a good book and getting lost in the story.
        I&apos;m currently on book 4 of the{" "}
        <strong className="font-semibold text-foreground">Dungeon Crawler Carl</strong> series.
      </>
    ),
  },
  {
    title: "Traveling",
    art: <Plane />,
    text: (
      <>
        I love exploring new places and seeing everything this world has to offer. This year took me
        to Orlando, Charlotte, Paris, Nice, NOLA, and Palm Springs.
      </>
    ),
  },
];

export function OfflineCards() {
  return (
    <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {items.map((item) => (
        <li key={item.title} className="rounded-[2rem] border border-border bg-secondary px-7 py-8">
          <div className="mx-auto mb-6 h-[110px] [&>svg]:mx-auto [&>svg]:h-full [&>svg]:w-auto [&>svg]:overflow-visible">
            {item.art}
          </div>
          <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-foreground">{item.title}</h3>
          <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
