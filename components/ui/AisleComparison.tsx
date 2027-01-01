import { CoolerDoor, MARIGOLD, Product, SKY, type Color, type Shape } from "@/components/ui/CoolerDoor";

/**
 * Two store scenes showing why one cooler door can take one photo or several:
 * the camera's angle is the same, but less space means it covers less of the door.
 * Abstract on purpose, with unbranded products in a monochrome palette.
 */
const DOOR = { x: 404, top: 120, floor: 440 };
const SIDE_SHELVES: [Shape, Color, Color][] = [
  ["bottle", "mid", "pale"],
  ["can", "sky", "deep"],
  ["bottle", "soft", "sky"],
  ["can", "mist", "pale"],
  ["bottle", "deep", "pale"],
];

function Cooler() {
  return (
    <>
      <rect x={DOOR.x} y={DOOR.top} width="92" height="320" rx="6" fill="#3A4250" />
      <rect x="410" y="130" width="76" height="294" fill="#EAF4FA" />
      {SIDE_SHELVES.map(([shape, color, label], i) => {
        const y = 188 + i * 58;
        return (
          <g key={i}>
            <path d={`M410 ${y + 1}h76`} stroke="#AEBBCB" strokeWidth="5" />
            {[428, 448, 468].map((x) => (
              <Product key={x} shape={shape} x={x} y={y - 1} color={color} label={label} scale={0.4} />
            ))}
          </g>
        );
      })}
      <path d="M404 124V436" stroke={SKY} strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

function BackShelf({ right }: { right: number }) {
  return (
    <>
      <rect x={right - 90} y="160" width="90" height="280" rx="5" className="fill-[#BAC6D3] dark:fill-[#6C7F95]" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={right - 82} y={168 + i * 68} width="74" height="56" rx="3" className="fill-[#A9B7C7] dark:fill-[#5E7188]" />
      ))}
    </>
  );
}

// The same camera angle in both scenes, so distance alone decides the coverage
const LENS_Y = 272;
const LENS_ANGLE = 0.625;

function CameraView({ lens }: { lens: number }) {
  const reach = (DOOR.x - lens) * LENS_ANGLE;
  return (
    <>
      <path d={`M${lens + 4} ${LENS_Y}L404 ${LENS_Y - reach}V${LENS_Y + reach}Z`} fill={MARIGOLD} opacity=".45" />
      <g fill="none" className="stroke-[#C47A10] dark:stroke-[#F8B859]">
        <path d={`M404 ${LENS_Y - reach}L${lens + 4} ${LENS_Y}L404 ${LENS_Y + reach}`} strokeWidth="2.5" strokeDasharray="8 6" />
        <path d={`M404 ${LENS_Y - reach}V${LENS_Y + reach}`} strokeWidth="8" strokeLinecap="round" />
      </g>
    </>
  );
}

const SKIN = "#E0A07E";
const SKIN_SHADE = "#C6815F";
const HAIR = "#22303F";
const SHIRT = "#1F78AD";
const SEAM = "#14608E";

function Rep({ lens }: { lens: number }) {
  return (
    <g transform={`translate(${lens - 78} 0)`}>
      {/* Ponytail and far arm */}
      <path fill={HAIR} d="M-7 193C-22 184-35 195-32 211C-30 223-36 231-43 234C-30 241-17 232-17 217C-17 210-13 206-7 205Z" />
      <path d="M14 250L33 289L68 283" fill="none" stroke={SKIN_SHADE} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      {/* Legs */}
      <path fill={SKIN_SHADE} d="M-29 418h11l-2 14h-11z" />
      <path fill="#182B3E" d="M-14 306C-16 350-24 386-33 421L-17 425C-5 394 8 356 14 312Z" />
      <path fill={HAIR} d="M-33 429l14 1c2 4 9 5 12 10h-27z" />
      <path fill={SKIN} d="M6 420h10v13H6z" />
      <path fill="#21384F" d="M-15 304H19C25 344 23 384 20 424H3C1 388-3 350-13 318Z" />
      <path d="M12 318C15 350 14 385 12 420" fill="none" stroke="#3C5670" strokeWidth="1.2" />
      <path fill={HAIR} d="M4 430h13c3 4 13 4 17 10H4z" />
      {/* Neck and shirt */}
      <path fill={SKIN_SHADE} d="M-4 218H10L11 240C6 247-2 247-6 240Z" />
      <path fill={SHIRT} d="M-6 236C-2 245 7 245 11 236C18 237 22 242 23 250C25 272 20 290 20 309H-16C-16 290-21 268-17 248C-15 240-11 237-6 236Z" />
      <path d="M-13 262C-10 276-11 290-12 302" fill="none" stroke={SEAM} strokeWidth="1.4" strokeLinecap="round" />
      {/* Head */}
      <path fill={SKIN} d="M-7 196C-7 182 23 180 24 197L24.5 204L28.5 210.5C29 212 27 213 25 213C25.5 222 20 228 12 227.5C2 227-7 217-7 205Z" />
      <path fill={HAIR} d="M-12 208C-20 181 1 169 16 175C26 178 29 188 25 195C17 196 9 193 5 188C6 199 3 208-1 215C-8 216-11 213-12 208Z" />
      <circle cx="0" cy="207" r="4.5" fill={SKIN} />
      <ellipse cx="18.5" cy="203.5" rx="1.7" ry="2.3" fill={HAIR} />
      <path d="M15 197.5q3.5-2 6.5-.5M16 217.5q3.5 3 7.5 0" fill="none" stroke={HAIR} strokeWidth="1.4" strokeLinecap="round" />
      {/* Tablet and near arm */}
      <rect x="73" y="238" width="9" height="70" rx="4" fill="#111A26" />
      <rect x="73" y="238" width="3" height="70" rx="1.5" fill="#5E7A93" />
      <path d="M0 252L9 292L66 276" fill="none" stroke={SKIN} strokeWidth="11.5" strokeLinecap="round" strokeLinejoin="round" />
      <path fill={SHIRT} d="M-10 243C-5 236 7 238 9 247L16 274L-4 280C-10 268-14 252-10 243Z" />
      <path d="M9 249L15.5 274L-3.5 279.5C-8 270-11 260-11 251" fill="none" stroke={SEAM} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
      <path fill={SKIN} d="M62 269c5-4 11-4 15-2c2 1 1 4-1 4l-5 1c4 1 5 4 3 7c-3 5-9 5-13 3z" />
    </g>
  );
}

function Photo({ id, x, scale, offset }: { id: string; x: number; scale: number; offset: number }) {
  return (
    <g transform={`translate(${x} 474)`}>
      <clipPath id={id}>
        <rect width="150" height="112" rx="8" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect width="150" height="112" fill="#8F9DB3" />
        <g transform={`translate(${75 - 220 * scale} ${offset}) scale(${scale})`}>
          <CoolerDoor />
        </g>
      </g>
      <rect width="150" height="112" rx="8" fill="none" stroke="#fff" strokeWidth="5" />
    </g>
  );
}

function Scene({ lens, shelf, label, children }: { lens: number; shelf: number; label: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 64 516 546"
      className="mt-5 block h-auto w-full rounded-2xl bg-[#E3EAF2] dark:bg-[#4B5E74]"
      role="img"
      aria-label={label}
    >
      <rect y="441" width="516" height="170" className="fill-white/35 dark:fill-black/20" />
      <path d="M0 440H516" stroke="#1E2330" strokeWidth="2" />
      <BackShelf right={shelf} />
      <Cooler />
      <CameraView lens={lens} />
      <Rep lens={lens} />
      {children}
    </svg>
  );
}

export function AisleComparison() {
  const label = "text-xs font-semibold uppercase tracking-[0.14em]";
  const title = "mt-2 font-display text-2xl font-bold leading-snug tracking-[-0.02em]";

  return (
    <figure className="not-prose my-12 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-8">
      <div>
        <p className={`${label} text-muted-foreground`}>Wider aisle</p>
        <p className={title}>One photo fits the entire door</p>
        <Scene lens={160} shelf={26} label="A rep stands back from a cooler in a wide aisle. The camera's view covers the whole door, so one photo is enough.">
          <Photo id="aisle-photo-full" x={183} scale={0.098} offset={3} />
        </Scene>
      </div>
      <div>
        <p className={`${label} text-[hsl(var(--section-accent,var(--primary)))]`}>Smaller store</p>
        <p className={title}>Limited space takes several photos</p>
        <Scene lens={306} shelf={186} label="A rep stands close to a cooler in a narrow aisle. The camera's view covers only part of the door, so it takes several photos.">
          {[0, 1, 2].map((i) => (
            <Photo key={i} id={`aisle-photo-${i}`} x={19 + i * 164} scale={0.318} offset={-i * 116} />
          ))}
        </Scene>
      </div>
    </figure>
  );
}
