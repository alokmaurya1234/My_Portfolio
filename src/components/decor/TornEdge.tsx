interface TornEdgeProps {
  /** background of the section above (Tailwind bg-* class) */
  from: string;
  /** fill of the section below (Tailwind fill-* class) */
  to: string;
  /** changes the shape of the tear, so edges on the page don't look identical */
  seed?: number;
}

const WIDTH = 1440;
const HEIGHT = 48;
const STEP = 16;

/** Small deterministic random generator, so the server and browser draw the same edge. */
function random(seed: number) {
  let t = seed;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** Path of a ripped paper edge: a jagged line across, filled down to the bottom. */
function tornPath(seed: number, lift: number) {
  const rand = random(seed);
  let y = HEIGHT * 0.5;
  const points: string[] = [];
  for (let x = 0; x <= WIDTH; x += STEP) {
    y = Math.min(HEIGHT - 8, Math.max(8, y + (rand() - 0.5) * 14));
    points.push(`${x},${(y - lift + (rand() - 0.5) * 4).toFixed(1)}`);
  }
  return `M0,${HEIGHT} L${points.join(" L")} L${WIDTH},${HEIGHT} Z`;
}

/**
 * A torn-paper transition between two sections. The white layer behind is the paper's
 * ripped fibres showing through, like a page torn by hand. Decorative only.
 */
export default function TornEdge({ from, to, seed = 1 }: TornEdgeProps) {
  return (
    <div aria-hidden="true" className={`relative -my-px ${from}`}>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="block h-7 w-full md:h-11">
        <path d={tornPath(seed, 4)} fill="#fff" fillOpacity="0.75" />
        <path d={tornPath(seed, 0)} className={to} />
      </svg>
    </div>
  );
}
