import { Product, type Color, type Shape } from "@/components/ui/CoolerDoor";

/**
 * A tilted, lo-fi results screen: one submitted photo beside the products recognized in it.
 * Deliberately generic, with placeholder names, fictional packaging and no metrics.
 */
type Brand = "sun" | "wave" | "peak";
type Shelf = { shape: Shape; fill: [Color, Color][]; brand?: Brand; from?: number; count?: number };

const shelfY = (shelf: number) => 132 + shelf * 130;
const slotX = (slot: number) => 43 + slot * 46;

// Everything outside a recognized group stays pale
const SHELVES: Shelf[] = [
  { shape: "bottle", fill: [["mist", "pale"]], brand: "sun", from: 0, count: 3 },
  { shape: "can", fill: [["pale", "mist"]], brand: "wave", from: 3, count: 3 },
  { shape: "bottle", fill: [["mist", "pale"], ["sky", "pale"]], brand: "peak", from: 1, count: 2 },
  { shape: "can", fill: [["sky", "pale"]] },
];

const RESULTS: { brand: Brand; name: string }[] = [
  { brand: "sun", name: "Product A" },
  { brand: "wave", name: "Product B" },
  { brand: "peak", name: "Product C" },
];

const BOTTLE = "M-7 -108h14v28c0 9 12 13 12 26v48q0 6 -6 6h-26q-6 0 -6 -6v-48c0 -13 12 -17 12 -26z";

function BrandedProduct({ brand }: { brand: Brand }) {
  if (brand === "wave") {
    const wave = "q4.5 -8 9 0t9 0t9 0t9 0";
    return (
      <>
        <path fill="#B9CBD7" d="M-16 -86h32l4 8v70l-4 8h-32l-4 -8v-70z" />
        <path fill="#1F78AD" d="M-20 -76h40v66h-40z" />
        <path d={`M-18 -52${wave}M-18 -40${wave}M-18 -28${wave}`} fill="none" stroke="#EAF4FA" strokeWidth="4" />
      </>
    );
  }
  const sun = brand === "sun";
  return (
    <>
      <path fill={sun ? "#0F4C70" : "#2F6C92"} d={BOTTLE} />
      <path fill={sun ? "#82C6ED" : "#22303F"} d="M-8 -113h16v10h-16z" />
      <path fill={sun ? "#EAF4FA" : "#22303F"} d="M-19 -50h38v36h-38z" />
      {sun ? (
        <>
          <path fill="#1F78AD" d="M-8 -27a8 8 0 0 1 16 0z" />
          <path d="M-13 -24H13M0 -40v-4M-10 -36l-3 -3M10 -36l3 -3" stroke="#1F78AD" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path fill="#82C6ED" d="M-19 -18L-5 -42L4 -28L9 -34L19 -18V-14H-19Z" />
          <path fill="#fff" d="M-5 -42L-9 -35L-5 -32L-1 -35Z" />
        </>
      )}
    </>
  );
}

function Badge({ x, y, children }: { x: number; y: number; children: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="15" fill="#0F5D8A" stroke="#fff" strokeWidth="3" />
      <text y="5.5" textAnchor="middle" fontSize="16" fontWeight="700" fill="#fff">
        {children}
      </text>
    </g>
  );
}

function SubmittedPhoto() {
  return (
    <>
      <rect width="316" height="548" rx="6" fill="#3A4250" />
      <rect x="12" y="12" width="292" height="524" fill="#F3F8FB" />
      {SHELVES.map(({ shape, fill, brand, from = 0, count = 0 }, shelf) => (
        <g key={shelf} transform={`translate(0 ${shelfY(shelf)})`}>
          <rect x="12" width="292" height="8" fill="#AEBBCB" />
          {Array.from({ length: 6 }, (_, slot) => {
            const recognized = brand && slot >= from && slot < from + count;
            const [color, label] = fill[Math.floor(slot / 3) % fill.length];
            return recognized ? (
              <g key={slot} transform={`translate(${slotX(slot)} 0)`}>
                <BrandedProduct brand={brand} />
              </g>
            ) : (
              <g key={slot} opacity=".7">
                <Product shape={shape} x={slotX(slot)} y={0} color={color} label={label} scale={0.93} />
              </g>
            );
          })}
        </g>
      ))}
      {SHELVES.map(({ shape, brand, from = 0, count = 0 }, shelf) => {
        if (!brand) return null;
        const height = shape === "bottle" ? 122 : 100;
        const x = slotX(from) - 25;
        const y = shelfY(shelf) - height + 3;
        return (
          <g key={shelf}>
            <rect x={x} y={y} width={count * 46 + 4} height={height} rx="9" fill="none" stroke="#0F5D8A" strokeWidth="4" />
            <Badge x={x + count * 46} y={y + 6}>
              {shelf + 1}
            </Badge>
          </g>
        );
      })}
    </>
  );
}

const surface = "fill-white dark:fill-[#1C2739]";
const tile = "fill-[#E6EEF5] dark:fill-[#2B3A50]";
const bar = "fill-[#CBD6E2] dark:fill-[#43556E]";

export function ResultsScreen() {
  return (
    <svg
      viewBox="0 0 960 684"
      className="mx-auto -mb-10 mt-8 block h-auto w-full max-w-[880px] sm:-mb-12"
      role="img"
      aria-label="A simplified, tilted results screen. A submitted cooler photo has three groups of recognized products outlined, each numbered to match a product in the list beside it."
    >
      <g transform="translate(168 24) rotate(10)">
        <rect x="-9" y="-9" width="798" height="776" rx="32" className="fill-[#0F4C70]/10 dark:fill-black/30" />
        <rect width="780" height="766" rx="24" className={surface} />
        {/* Placeholder header */}
        <circle cx="42" cy="38" r="13" className={tile} />
        <rect x="68" y="32" width="120" height="12" rx="6" className={bar} />
        <rect x="690" y="32" width="62" height="12" rx="6" className={tile} />
        <path d="M0 76H780" strokeWidth="2" className="stroke-[#E1E8F0] dark:stroke-[#2B3A50]" />
        {/* Submitted photo */}
        <clipPath id="results-photo">
          <rect x="28" y="102" width="364" height="640" rx="16" />
        </clipPath>
        <g clipPath="url(#results-photo)">
          <rect x="28" y="102" width="364" height="640" className="fill-[#C3D0DE] dark:fill-[#4B5E74]" />
          <g transform="translate(52 128)">
            <SubmittedPhoto />
          </g>
        </g>
        {/* Recognized products */}
        <text x="424" y="127" fontSize="23" fontWeight="700" className="fill-[#0E1726] font-display dark:fill-white">
          Recognized products
        </text>
        {RESULTS.map(({ brand, name }, i) => (
          <g key={brand} transform={`translate(424 ${150 + i * 122})`}>
            <rect x="1" y="1" width="326" height="106" rx="14" fill="none" strokeWidth="2" className="stroke-[#D5E0EA] dark:stroke-[#34455D]" />
            <rect x="13" y="13" width="82" height="82" rx="10" className="fill-[#E6EEF5] dark:fill-[#D3E3EE]" />
            <g transform={`translate(54 ${brand === "wave" ? 84 : 88}) scale(.66)`}>
              <BrandedProduct brand={brand} />
            </g>
            <text x="114" y="61.5" fontSize="21" fontWeight="700" className="fill-[#0E1726] dark:fill-white">
              {name}
            </text>
            <Badge x={296} y={54}>
              {i + 1}
            </Badge>
          </g>
        ))}
        {/* More results, left as placeholders */}
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(424 ${516 + i * 122})`} opacity={i ? 0.5 : 0.8}>
            <rect x="1" y="1" width="326" height="106" rx="14" fill="none" strokeWidth="2" className="stroke-[#D5E0EA] dark:stroke-[#34455D]" />
            <rect x="13" y="13" width="82" height="82" rx="10" className={tile} />
            <rect x="114" y="47" width="116" height="13" rx="6.5" className={bar} />
          </g>
        ))}
      </g>
    </svg>
  );
}
