/**
 * Shared cooler drawing for the image capture illustrations: flat, unbranded
 * bottles and cans in a monochrome blue palette.
 */
export const SKY = "#82C6ED";
/** Marks what the camera captures, so it stands apart from the blue scene. */
export const MARIGOLD = "#F8B859";
const COLORS = { mid: "#2F6C92", soft: "#6C9DBA", sky: "#A8CCE1", deep: "#0F4C70", pale: "#CADCE7", mist: "#88B3CC" };

export type Color = keyof typeof COLORS;
export type Shape = "bottle" | "can";

export function Product({ shape, x, y, color, label, scale = 1 }: { shape: Shape; x: number; y: number; color: Color; label: Color; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {shape === "bottle" ? (
        <>
          <path fill={COLORS[color]} d="M-7 -114h14v30c0 9 12 13 12 27v51q0 6-6 6h-26q-6 0-6-6v-51c0-14 12-18 12-27z" />
          <path fill={COLORS.pale} d="M-8 -119h16v9h-16z" />
          <path fill={COLORS[label]} d="M-17.5 -46h35v26h-35z" />
        </>
      ) : (
        <>
          <path fill="#B9CBD7" d="M-16 -80h32l4 8v64l-4 8h-32l-4-8v-64z" />
          <path fill={COLORS[color]} d="M-18.8 -70h37.6v60h-37.6z" />
          <path fill={COLORS[label]} d="M-18.8 -48h37.6v17h-37.6z" />
        </>
      )}
    </g>
  );
}

// The door seen from the front: shape, body color, label color, count
const FRONT_SHELVES: [Shape, Color, Color, number][][] = [
  [["bottle", "mid", "pale", 4], ["bottle", "soft", "pale", 4]],
  [["can", "sky", "deep", 3], ["can", "mist", "pale", 3], ["can", "pale", "mist", 2]],
  [["bottle", "soft", "sky", 3], ["bottle", "mid", "mist", 3], ["bottle", "deep", "pale", 2]],
  [["can", "deep", "sky", 4], ["can", "pale", "soft", 4]],
  [["bottle", "mid", "sky", 2], ["bottle", "deep", "pale", 3], ["bottle", "soft", "pale", 3]],
  [["can", "mist", "pale", 4], ["can", "sky", "pale", 4]],
  [["bottle", "mid", "pale", 5], ["bottle", "soft", "mist", 3]],
];

/** The full cooler door from the front, drawn at 440 × 1080. */
export function CoolerDoor() {
  return (
    <>
      <rect width="440" height="1080" fill="#3A4250" />
      <rect x="14" y="14" width="412" height="1052" fill="#EAF4FA" />
      {FRONT_SHELVES.map((groups, shelf) => {
        const base = 164 + shelf * 150;
        const products = groups.flatMap(([shape, color, label, count]) =>
          Array.from({ length: count }, () => ({ shape, color, label }))
        );
        return (
          <g key={shelf}>
            <rect x="14" y={base} width="412" height="12" fill="#AEBBCB" />
            {products.map((product, i) => (
              <Product key={i} {...product} x={45 + i * 50} y={base} />
            ))}
          </g>
        );
      })}
    </>
  );
}
