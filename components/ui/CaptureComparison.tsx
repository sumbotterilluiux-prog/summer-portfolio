"use client";

import { useEffect, useRef } from "react";
import { CoolerDoor, MARIGOLD } from "@/components/ui/CoolerDoor";

/**
 * Animated comparison of two ways to photograph a tall cooler door in sections:
 * a fixed 3×3 grid and a guided overlay. Abstract on purpose, with unbranded products.
 *
 * The markup renders the finished state, so it reads without JavaScript or motion.
 * The animation then drives the same elements from a single timeline.
 */
const INK = "#1E2330";

// Door placement inside each 516 × 620 drawing
const DOOR = { x: 148, y: 40, width: 220 };

function Door() {
  return (
    <g transform={`translate(${DOOR.x} ${DOOR.y}) scale(.5)`}>
      <CoolerDoor />
    </g>
  );
}

// Fixed grid: center first, then clockwise around it
const CELL = { width: 138, height: 180 };
const GRID_ORDER = [4, 1, 2, 5, 8, 7, 6, 3, 0];
const cellAt = (index: number) => ({
  x: 258 - CELL.width * 1.5 + (index % 3) * CELL.width,
  y: DOOR.y + Math.floor(index / 3) * CELL.height,
});

// Guided overlay: three overlapping photos
const SHOT = { x: DOOR.x - 24, width: DOOR.width + 48, height: 230, step: 155, overlap: 75 };
const shotY = (index: number) => DOOR.y + index * SHOT.step;

// Timeline, in milliseconds
const FINISHED = 8400;
const GRID_START = 600;
const GRID_STEP = 780;
const SHOT_TIMES = [700, 3500, 6300];

const progress = (t: number, from: number, to: number) => Math.max(0, Math.min(1, (t - from) / (to - from)));
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

function createRenderer(root: HTMLElement) {
  const all = (name: string) => Array.from(root.querySelectorAll<SVGElement>(`[data-part="${name}"]`));
  const set = (el: SVGElement, attrs: Record<string, string | number>) =>
    Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, String(value)));

  const gridClips = all("grid-clip");
  const gridCells = all("grid-cell");
  const shots = all("shot");
  const ghosts = all("ghost");
  const checks = all("check");
  const [gridFrame] = all("grid-frame");
  const gridNumbers = all("grid-number");
  const [shotFrame] = all("shot-frame");
  const [shotClip] = all("shot-clip");

  return (t: number) => {
    gridCells.forEach((cell, i) => {
      const taken = progress(t, GRID_START + i * GRID_STEP, GRID_START + i * GRID_STEP + 180);
      set(gridClips[i], { width: taken > 0 ? CELL.width : 0 });
      set(cell, { "stroke-opacity": 0.25 + 0.6 * taken });
    });
    const step = Math.max(0, Math.min(8, Math.floor((t - GRID_START + GRID_STEP - 320) / GRID_STEP)));
    const move = ease(progress(t, GRID_START + step * GRID_STEP - 320, GRID_START + step * GRID_STEP - 60));
    const from = cellAt(GRID_ORDER[Math.max(0, step - 1)]);
    const to = cellAt(GRID_ORDER[step]);
    const gridEnd = GRID_START + 8 * GRID_STEP;
    set(gridFrame, {
      transform: `translate(${from.x + (to.x - from.x) * move} ${from.y + (to.y - from.y) * move})`,
      opacity: 1 - progress(t, gridEnd + 300, gridEnd + 600),
    });
    gridNumbers.forEach((number, i) => {
      const start = GRID_START + i * GRID_STEP;
      set(number, { opacity: 0.35 + 0.65 * progress(t, start, start + 200) });
    });

    const moves = [ease(progress(t, 1700, 2900)), ease(progress(t, 4500, 5700))];
    set(shotFrame, {
      transform: `translate(${SHOT.x} ${DOOR.y + SHOT.step * (moves[0] + moves[1])})`,
      opacity: 1 - progress(t, 6800, 7100),
    });
    let capturedHeight = 0;
    SHOT_TIMES.forEach((time, i) => {
      const taken = progress(t, time, time + 180);
      if (taken > 0) capturedHeight = i * SHOT.step + SHOT.height;
      set(shots[i], { opacity: taken });
    });
    set(shotClip, { height: capturedHeight });
    ghosts.forEach((ghost, i) =>
      set(ghost, {
        transform: `translate(0 ${-SHOT.step * (1 - moves[i])})`,
        opacity: progress(t, SHOT_TIMES[i] + 400, SHOT_TIMES[i] + 800),
      })
    );
    checks.forEach((check, i) => {
      const shown = progress(t, SHOT_TIMES[i + 1] - 600, SHOT_TIMES[i + 1] - 380);
      const scale = shown * (1 + 0.25 * Math.sin(shown * Math.PI));
      set(check, {
        transform: `translate(${SHOT.x + SHOT.width} ${shotY(i + 1) + SHOT.overlap / 2}) scale(${scale})`,
      });
    });
  };
}

// The grid stays neutral; the overlay carries the marigold accent
const accentText = "text-[hsl(var(--case-accent-najaa))]";
const overlayLine = "stroke-[#C47A10] dark:stroke-[#F8B859]";
const drawing = "mt-auto block h-auto w-full rounded-2xl";

export function CaptureComparison() {
  const ref = useRef<HTMLElement>(null);

  // Plays once each time the drawings scroll into view, then rests on the finished state
  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const render = createRenderer(root);
    let frame = 0;
    const play = () => {
      let time = 0;
      let last: number | null = null;
      frame = requestAnimationFrame(function tick(now) {
        if (last !== null) time = Math.min(time + Math.min(now - last, 60), FINISHED);
        last = now;
        render(time);
        if (time < FINISHED) frame = requestAnimationFrame(tick);
      });
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) play();
        else render(FINISHED);
      },
      { threshold: 0.25 }
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <figure
      ref={ref}
      className="not-prose my-12"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-8">
        <div className="flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Fixed grid</p>
          <p className="mt-2 font-display text-2xl font-bold leading-snug tracking-[-0.02em]">Predefined capture sequence</p>
          <p className="mb-6 mt-1.5 text-pretty text-base leading-relaxed text-muted-foreground">
            Reps begin in the center and work around the remaining sections.
          </p>
          <svg
            viewBox="0 0 516 620"
            className={`${drawing} bg-[#E3EAF2] grayscale dark:bg-[#4B5E74]`}
            role="img"
            aria-label="A three by three grid of photos over a tall, narrow cooler door. The center is captured first, and the side photos fall mostly outside the door."
          >
            <clipPath id="capture-grid-clip">
              {GRID_ORDER.map((index) => (
                <rect key={index} data-part="grid-clip" {...cellAt(index)} {...CELL} />
              ))}
            </clipPath>
            <g opacity=".3">
              <Door />
            </g>
            <g clipPath="url(#capture-grid-clip)">
              <Door />
            </g>
            {GRID_ORDER.map((index) => {
              const { x, y } = cellAt(index);
              return (
                <rect
                  key={index}
                  data-part="grid-cell"
                  x={x + 3}
                  y={y + 3}
                  width={CELL.width - 6}
                  height={CELL.height - 6}
                  rx="8"
                  fill="none"
                  className="stroke-[#56657A] dark:stroke-[#C3D0DD]"
                  strokeWidth="3"
                  strokeOpacity=".85"
                />
              );
            })}
            <rect data-part="grid-frame" {...CELL} rx="10" fill="none" className="stroke-foreground" strokeWidth="6" opacity="0" />
            {/* Numbered so the fixed order reads without the animation */}
            {GRID_ORDER.map((index, i) => {
              const { x, y } = cellAt(index);
              return (
                <g key={index} data-part="grid-number" transform={`translate(${x + CELL.width / 2} ${y + CELL.height / 2})`}>
                  <circle r="23" fill={INK} />
                  <text y="8" textAnchor="middle" fontSize="22" fontWeight="700" fill="#fff">
                    {i + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex flex-col">
          <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${accentText}`}>Guided overlay</p>
          <p className="mt-2 font-display text-2xl font-bold leading-snug tracking-[-0.02em]">Flexible capture sequence</p>
          <p className="mb-6 mt-1.5 text-pretty text-base leading-relaxed text-muted-foreground">
            Reps use the previous photo as a reference to align each subsequent shot.
          </p>
          <svg
            viewBox="0 0 516 620"
            className={`${drawing} bg-[#FCEFD4] dark:bg-[#4B5E74]`}
            role="img"
            aria-label="The same cooler door captured in overlapping photos. A see-through strip of the previous photo helps line up the next one."
          >
            <clipPath id="capture-shot-clip">
              <rect data-part="shot-clip" y={DOOR.y} width="516" height="540" />
            </clipPath>
            {[1, 2].map((i) => (
              <clipPath key={i} id={`capture-strip-${i}`}>
                <rect x={SHOT.x} y={shotY(i)} width={SHOT.width} height={SHOT.overlap} />
              </clipPath>
            ))}
            <g opacity=".3">
              <Door />
            </g>
            <g clipPath="url(#capture-shot-clip)">
              <Door />
            </g>
            {[0, 1, 2].map((i) => (
              <rect
                key={i}
                data-part="shot"
                x={SHOT.x}
                y={shotY(i)}
                width={SHOT.width}
                height={SHOT.height}
                rx="12"
                fill="none"
                className={overlayLine}
                strokeWidth="3"
              />
            ))}
            {[1, 2].map((i) => (
              <g key={i} data-part="ghost">
                <g clipPath={`url(#capture-strip-${i})`}>
                  <Door />
                  <rect x={SHOT.x} y={shotY(i)} width={SHOT.width} height={SHOT.overlap} fill={MARIGOLD} opacity=".55" />
                </g>
                <path d={`M${SHOT.x} ${shotY(i) + SHOT.overlap}h${SHOT.width}`} className={overlayLine} strokeWidth="3" strokeDasharray="9 7" />
              </g>
            ))}
            <rect
              data-part="shot-frame"
              width={SHOT.width}
              height={SHOT.height}
              rx="13"
              fill="none"
              className={overlayLine}
              strokeWidth="7"
              opacity="0"
            />
            {[1, 2].map((i) => (
              <g key={i} data-part="check" transform={`translate(${SHOT.x + SHOT.width} ${shotY(i) + SHOT.overlap / 2})`}>
                <circle r="19" fill={MARIGOLD} stroke="#fff" strokeWidth="3" />
                <path d="M-8 0l6 6 10-12" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </figure>
  );
}
