"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import { avatar } from "@/content/avatar";
import { profile } from "@/content/profile";
import { DURATION, EASE_OUT_EXPO } from "@/lib/motion";

/** How strongly things follow the mouse (px / degrees at the screen edge) */
const PARALLAX = { avatarTilt: 6, avatarShift: 12, firstName: 16, lastName: 28 } as const;
const SPRING = { stiffness: 70, damping: 20, mass: 0.6 };

/** Playful tilt (degrees) and lift (% of the letter height) of each letter, like stickers on a wall */
const FIRST_NAME_TILTS = [
  [-5, 2],
  [3, -3],
  [-3, 4],
  [6, -2],
] as const;
const LAST_NAME_TILTS = [
  [4, -2],
  [-4, 3],
  [3, -4],
  [-6, 2],
  [4, -3],
  [-3, 3],
] as const;
const LETTER_STAGGER_MS = 60;

/**
 * The interactive part of the hero: the giant name with the avatar standing in front of it.
 * On desktop both react gently to the mouse.
 */
export default function HeroStage() {
  const reduceMotion = useReducedMotion();

  // Mouse position, -1 (left) to 1 (right), smoothed by a spring
  const pointerX = useMotionValue(0);
  const smoothX = useSpring(pointerX, SPRING);

  useEffect(() => {
    if (reduceMotion) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointerX, reduceMotion]);

  const firstNameX = useTransform(smoothX, [-1, 1], [PARALLAX.firstName, -PARALLAX.firstName]);
  const lastNameX = useTransform(smoothX, [-1, 1], [PARALLAX.lastName, -PARALLAX.lastName]);
  const avatarX = useTransform(smoothX, [-1, 1], [-PARALLAX.avatarShift, PARALLAX.avatarShift]);
  const avatarTilt = useTransform(smoothX, [-1, 1], [-PARALLAX.avatarTilt, PARALLAX.avatarTilt]);

  const nameClass = "block text-display font-extrabold uppercase";

  return (
    <div className="relative lg:absolute lg:inset-0">
      <h1 className="relative z-0 lg:absolute lg:inset-0">
        <span className="sr-only">
          {profile.name}, {profile.roles.join(", ")}
        </span>
        <motion.span aria-hidden="true" style={{ x: firstNameX }} className="block lg:absolute lg:left-0 lg:top-[13%]">
          <BouncyWord word={profile.firstName} tilts={FIRST_NAME_TILTS} className={nameClass} />
        </motion.span>
        <motion.span aria-hidden="true" style={{ x: lastNameX }} className="block lg:absolute lg:bottom-[24%] lg:right-0">
          <BouncyWord word={profile.lastName} tilts={LAST_NAME_TILTS} delay={240} className={`${nameClass} text-brand`} />
        </motion.span>
      </h1>

      {/* Avatar: rises in, then gently floats and turns toward the mouse */}
      <motion.div
        className="relative z-10 mx-auto -mt-[3vw] aspect-[2/3] w-[min(78vw,26rem)] [perspective:1200px] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[90%] lg:w-auto lg:-translate-x-1/2"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATION.slow * 1.2, ease: EASE_OUT_EXPO, delay: 0.35 }}
      >
        <motion.div className="relative h-full w-full" style={{ x: avatarX, rotateY: avatarTilt }}>
          <motion.div
            className="relative h-full w-full"
            animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src={avatar.src}
              alt={avatar.alt}
              fill
              preload
              sizes="(min-width: 1024px) 40vw, 80vw"
              className="object-contain object-bottom drop-shadow-[0_30px_40px_rgba(17,17,17,0.18)]"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/** A word whose letters pop in one by one, each slightly tilted; a letter straightens up on hover. */
function BouncyWord({
  word,
  tilts,
  delay = 0,
  className,
}: {
  word: string;
  tilts: ReadonlyArray<readonly [number, number]>;
  delay?: number;
  className: string;
}) {
  return (
    <span className={className}>
      {[...word].map((letter, i) => {
        const [tilt, lift] = tilts[i % tilts.length] ?? [0, 0];
        return (
          <span
            key={`${letter}-${i}`}
            style={{ rotate: `${tilt}deg`, translate: `0 ${lift}%`, animationDelay: `${delay + i * LETTER_STAGGER_MS}ms` }}
            className="inline-block origin-bottom animate-pop-in transition-[rotate,translate] duration-500 ease-out-expo hover:![rotate:0deg] hover:![translate:0_-6%]"
          >
            {letter}
          </span>
        );
      })}
    </span>
  );
}
