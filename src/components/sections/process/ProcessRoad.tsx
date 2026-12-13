"use client";

import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useEffect, useRef } from "react";
import Chibi from "@/components/mascot/Chibi";
import type { ProcessStep } from "@/types/content";

/** The road drawing box (SVG units). Stops sit low, high, low, high; text goes on the open side. */
const VIEW = { w: 1200, h: 700 };
const STOPS = [
  { x: 150, y: 450 },
  { x: 450, y: 250 },
  { x: 750, y: 450 },
  { x: 1050, y: 250 },
] as const;

/** A smooth wave through the stops: each bend leaves and arrives level. */
function roadPath() {
  const [first, ...rest] = STOPS;
  let d = `M ${first.x} ${first.y}`;
  let prev: { x: number; y: number } = first;
  for (const stop of rest) {
    const mid = (prev.x + stop.x) / 2;
    d += ` C ${mid} ${prev.y} ${mid} ${stop.y} ${stop.x} ${stop.y}`;
    prev = stop;
  }
  return d;
}
const ROAD = roadPath();

const pct = (value: number, of: number) => `${(value / of) * 100}%`;

/**
 * Desktop: a winding road through the four steps. As the page scrolls, the road fills in
 * maroon and mini Alok walks along it. Phones: the same idea, straight down.
 * Reduced motion: the road is drawn complete and mini Alok waits at the end.
 */
export default function ProcessRoad({ steps }: { steps: ProcessStep[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start 0.75", "end 0.6"] });
  const done = useMotionValue(1);
  const progress = reduceMotion ? done : scrollYProgress;

  // mini Alok's position on the road, in % of the box
  const walkerX = useMotionValue(pct(STOPS[0].x, VIEW.w));
  const walkerY = useMotionValue(pct(STOPS[0].y, VIEW.h));
  const place = (p: number) => {
    const path = pathRef.current;
    if (!path) return;
    const point = path.getPointAtLength(path.getTotalLength() * Math.min(1, Math.max(0, p)));
    walkerX.set(pct(point.x, VIEW.w));
    walkerY.set(pct(point.y, VIEW.h));
  };
  useMotionValueEvent(progress, "change", place);
  // eslint-disable-next-line react-hooks/exhaustive-deps -- place only reads refs and stable motion values
  useEffect(() => place(progress.get()), [progress]);

  return (
    <div ref={wrapRef}>
      {/* ---------- desktop: winding road ---------- */}
      <div className="relative hidden lg:block" style={{ aspectRatio: `${VIEW.w} / ${VIEW.h}` }}>
        <svg viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          {/* pencil sketch of the road still ahead */}
          <path d={ROAD} fill="none" className="stroke-brand/12" strokeWidth={56} strokeLinecap="round" />
          <path ref={pathRef} d={ROAD} fill="none" stroke="none" />
          <motion.path d={ROAD} fill="none" className="stroke-brand" strokeWidth={56} strokeLinecap="round" style={{ pathLength: progress }} />
          <path d={ROAD} fill="none" className="stroke-paper" strokeWidth={3} strokeDasharray="16 14" strokeLinecap="round" />
        </svg>

        {steps.map((step, i) => {
          const stop = STOPS[i];
          if (!stop) return null;
          const textAbove = stop.y < VIEW.h / 2;
          return (
            <div key={step.title}>
              <StopPin progress={progress} at={i / (STOPS.length - 1)} left={pct(stop.x, VIEW.w)} top={pct(stop.y, VIEW.h)} />
              <div
                className={`absolute w-[22%] -translate-x-1/2 ${textAbove ? "bottom-[68%]" : "top-[72%]"}`}
                style={{ left: pct(stop.x, VIEW.w) }}
              >
                <StepText step={step} index={i} />
              </div>
            </div>
          );
        })}

        <motion.div className="pointer-events-none absolute z-10 w-20 -translate-x-1/2 -translate-y-[88%]" style={{ left: walkerX, top: walkerY }}>
          <Chibi pose="point" animated className="w-full drop-shadow-[0_8px_10px_rgba(17,17,17,0.25)]" />
        </motion.div>
      </div>

      {/* ---------- phones and tablets: straight road down the side ---------- */}
      <ol className="relative space-y-14 pl-20 lg:hidden">
        <span aria-hidden="true" className="absolute inset-y-0 left-4 w-9 rounded-full bg-brand/12" />
        <motion.span
          aria-hidden="true"
          className="absolute inset-y-0 left-4 w-9 origin-top rounded-full bg-brand"
          style={{ scaleY: progress }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-y-3 left-[2.15rem] w-[3px] [background-image:linear-gradient(var(--color-paper)_55%,transparent_0)] [background-size:3px_26px]"
        />
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 z-10 w-16 -translate-y-full"
          style={{ top: useTransform(progress, (p) => `${p * 100}%`) }}
        >
          <Chibi pose="point" animated className="w-full" />
        </motion.span>
        {steps.map((step, i) => (
          <li key={step.title}>
            <StepText step={step} index={i} />
          </li>
        ))}
      </ol>
    </div>
  );
}

function StepText({ step, index }: { step: ProcessStep; index: number }) {
  return (
    <>
      <p className="text-6xl font-extrabold leading-none tracking-[-0.04em] text-brand">
        {String(index + 1).padStart(2, "0")}
        <span className="accent text-ink">.</span>
      </p>
      <h3 className="mt-3 text-2xl font-bold tracking-[-0.03em]">{step.title}</h3>
      <p className="mt-2 leading-relaxed text-ink/65">{step.description}</p>
    </>
  );
}

/** A round pin on the road that fills in once mini Alok reaches it. */
function StopPin({ progress, at, left, top }: { progress: MotionValue<number>; at: number; left: string; top: string }) {
  const reached = useTransform(progress, (p): number => (p >= at - 0.01 ? 1 : 0));
  const scale = useTransform(reached, [0, 1], [0.7, 1]);
  return (
    <span aria-hidden="true" className="absolute grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper shadow-md ring-4 ring-paper" style={{ left, top }}>
      <motion.span className="h-4 w-4 rounded-full bg-brand" style={{ opacity: reached, scale }} />
    </span>
  );
}
