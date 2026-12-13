"use client";

import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import { FiPause, FiPlay, FiVolume2, FiVolumeX } from "react-icons/fi";
import type { Reel } from "@/types/content";

/**
 * A vertical video. Desktop: plays while the mouse is over it.
 * Phones: tap the play button. Starts muted; the sound button unmutes.
 */
export default function ReelCard({ reel, bare = false }: { reel: Reel; /** video only, no caption or rounded frame (for the polaroid) */ bare?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const play = () => void videoRef.current?.play().catch(() => undefined);
  const pause = () => videoRef.current?.pause();

  const togglePlay = () => {
    if (videoRef.current?.paused) play();
    else pause();
  };

  // Only a real mouse should hover-play; a tap on a phone also fires pointer events
  const onPointerEnter = (event: PointerEvent) => event.pointerType === "mouse" && play();
  const onPointerLeave = (event: PointerEvent) => event.pointerType === "mouse" && pause();

  const iconButton =
    "grid h-10 w-10 place-items-center rounded-full bg-paper/15 text-paper backdrop-blur-md transition-colors hover:bg-paper hover:text-ink";

  return (
    <figure className="group">
      <div
        className={`relative aspect-[9/16] overflow-hidden bg-ink ${bare ? "rounded-[2px]" : "rounded-[1.5rem] shadow-[0_30px_60px_-25px_rgba(17,17,17,0.5)]"}`}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
      >
        <video
          ref={videoRef}
          src={reel.src}
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
          aria-label={`${reel.title} video`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />

        <span className="label-mono absolute left-4 top-4 rounded-full bg-paper px-3 py-1.5 text-ink">{reel.views}</span>

        <div className="absolute inset-x-4 bottom-4 flex justify-between">
          <button type="button" onClick={togglePlay} className={iconButton} aria-label={isPlaying ? `Pause ${reel.title}` : `Play ${reel.title}`}>
            {isPlaying ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => setIsMuted((muted) => !muted)}
            className={iconButton}
            aria-label={isMuted ? "Turn sound on" : "Turn sound off"}
          >
            {isMuted ? <FiVolumeX aria-hidden="true" /> : <FiVolume2 aria-hidden="true" />}
          </button>
        </div>
      </div>

      {!bare && (
        <figcaption className="mt-5">
          <h3 className="text-2xl font-bold tracking-[-0.03em]">{reel.title}</h3>
          <p className="mt-2 leading-relaxed text-ink/65">{reel.description}</p>
        </figcaption>
      )}
    </figure>
  );
}
