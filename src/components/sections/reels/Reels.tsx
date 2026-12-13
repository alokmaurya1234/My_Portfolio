import { FiArrowUpRight } from "react-icons/fi";
import Chibi from "@/components/mascot/Chibi";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/content/profile";
import { reels } from "@/content/reels";
import { STAGGER } from "@/lib/motion";
import ReelCard from "./ReelCard";

interface ReelsProps {
  index: number;
}

/** Each polaroid's tilt, tape angle and drop on the board, so they look pinned by hand */
const PINS = [
  { tilt: "-rotate-[4deg]", tape: "-rotate-[6deg]", offset: "" },
  { tilt: "rotate-[3deg]", tape: "rotate-[4deg]", offset: "lg:mt-16" },
  { tilt: "-rotate-[2deg]", tape: "-rotate-[2deg]", offset: "lg:mt-6" },
] as const;

/**
 * Reels as polaroids taped to a cream board. Hover (or keyboard focus inside) straightens
 * a polaroid and lifts it; the video plays while the mouse is over it.
 */
export default function Reels({ index }: ReelsProps) {
  const instagram = profile.socials.find((social) => social.icon === "instagram");

  return (
    <section
      id="reels"
      className="bg-paper-deep py-24 [background-image:radial-gradient(rgb(17_17_17/0.08)_1px,transparent_1.5px)] [background-size:22px_22px] md:py-32"
    >
      <div className="container-page">
        <SectionHeading
          index={index}
          sticker="camera"
          label="Reels"
          title={
            <>
              Content that gets <span className="accent text-brand">attention.</span>
            </>
          }
        />

        <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {reels.map((reel, i) => {
            const pin = PINS[i % PINS.length] ?? PINS[0];
            return (
              <li key={reel.id} className={pin.offset}>
                <Reveal delay={i * STAGGER}>
                  <figure
                    className={`group relative mx-auto max-w-xs bg-[#fbfaf7] p-3 pb-4 shadow-[0_24px_40px_-22px_rgba(17,17,17,0.55),0_2px_4px_rgba(17,17,17,0.08)] transition-[rotate,translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-2 hover:rotate-0 hover:shadow-[0_34px_60px_-24px_rgba(17,17,17,0.6)] focus-within:rotate-0 ${pin.tilt}`}
                  >
                    <Tape className={pin.tape} />
                    <ReelCard reel={reel} bare />
                    <figcaption className="px-1 pt-3">
                      <h3 className="font-hand text-[1.9rem] leading-none text-ink">{reel.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink/60">{reel.description}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            );
          })}

          {instagram && (
            <li className="lg:mt-24">
              <Reveal delay={reels.length * STAGGER}>
                <a
                  href={instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative mx-auto block aspect-square max-w-[16rem] rotate-[5deg] bg-[#f6dc7a] p-6 shadow-[0_20px_34px_-20px_rgba(17,17,17,0.55)] transition-[rotate,translate] duration-500 ease-out-expo hover:-translate-y-2 hover:rotate-0"
                >
                  <Tape className="rotate-[3deg]" />
                  <span className="font-hand block text-4xl leading-[0.95] text-ink">
                    More reels on Instagram
                    <FiArrowUpRight
                      aria-hidden="true"
                      className="ml-1 inline h-7 w-7 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                  <Chibi pose="camera" className="absolute -bottom-6 -right-4 w-20" />
                </a>
              </Reveal>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}

/** A strip of see-through tape holding the polaroid to the board. */
function Tape({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute -top-3 left-1/2 z-10 h-7 w-24 -translate-x-1/2 bg-paper/70 shadow-sm backdrop-blur-[1px] ${className}`}
    />
  );
}
