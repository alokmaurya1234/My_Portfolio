import Doodle from "@/components/decor/Doodle";
import ArrowLink from "@/components/ui/ArrowLink";
import { profile } from "@/content/profile";
import HeroStage from "./HeroStage";

/**
 * First screen: the "cover slide" of the portfolio.
 * Static text is rendered on the server; only HeroStage (name + avatar) runs in the browser.
 */
export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden lg:h-[100svh] lg:min-h-[720px]">
      {/* faint vertical grid lines, like a layout grid on a slide */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 container-page grid grid-cols-4 lg:grid-cols-6">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={`border-l border-line/50 ${i >= 4 ? "hidden lg:block" : ""}`} />
        ))}
      </div>

      <div className="container-page relative flex h-full flex-col pb-10 pt-28 lg:pt-24">
        {/* hand-drawn sparkles near the name (desktop) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 hidden animate-fade-up [animation-delay:900ms] lg:block">
          <Doodle variant="sparkle" className="absolute right-[6%] top-[33%] w-10 text-ink" />
          <Doodle variant="sparkle" className="absolute right-[11%] top-[29%] w-5 text-brand" />
          <Doodle variant="sparkle" className="absolute left-[44%] top-[16%] w-6 text-ink/80" />
        </div>

        <div className="relative mt-4 lg:absolute lg:inset-x-(--page-pad) lg:inset-y-0 lg:mt-0">
          <HeroStage />
        </div>

        <div className="relative z-20 mt-10 flex flex-col gap-8 lg:mt-auto lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md animate-fade-up [animation-delay:500ms]">
            <p className="accent text-3xl text-brand md:text-4xl">Hi, I&apos;m {profile.firstName}!</p>
            <p className="mt-3 text-lead text-ink/75">{profile.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ArrowLink href="#work">See my work</ArrowLink>
              <ArrowLink href="#about" variant="outline">
                More about me
              </ArrowLink>
            </div>
          </div>

          <a
            href="#about"
            className="label-mono hidden flex-col items-center gap-3 text-ink/55 transition-colors hover:text-brand animate-fade-up [animation-delay:650ms] lg:flex"
          >
            Scroll
            <span className="relative h-14 w-px overflow-hidden bg-line">
              <span className="absolute inset-0 bg-brand animate-scroll-cue" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
