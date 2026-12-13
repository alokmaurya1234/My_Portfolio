import { FiArrowUpRight } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";
import Sticker from "@/components/mascot/Sticker";
import Doodle from "@/components/decor/Doodle";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import ProjectBook from "./ProjectBook";
import ProjectSlide, { type SlideTheme } from "./ProjectSlide";

interface WorkProps {
  index: number;
}

/** Slides cycle through these colours, like a deck */
const SLIDE_THEMES: SlideTheme[] = ["paper", "ink"];

export default function Work({ index }: WorkProps) {
  const github = profile.socials.find((social) => social.icon === "github");

  return (
    <section id="work" className="py-24 lg:py-0">
      <ProjectBook
        count={projects.length}
        header={
          <SectionHeading
            index={index}
            label="Selected work"
            className="mb-10 lg:mb-8 short:lg:mb-5 short:lg:[&_h2]:mt-4"
            title={
              <>
                Things I&apos;ve <span className="accent text-brand">built.</span>
                <Doodle variant="loop-arrow" className="ml-4 hidden h-[0.7em] w-auto align-middle text-ink/60 md:inline-block" />
              </>
            }
          />
        }
      >
        {projects.map((project, i) => (
          <ProjectSlide
            key={project.slug}
            project={project}
            number={`${String(index).padStart(2, "0")}.${i + 1}`}
            theme={project.status === "in-progress" ? "brand" : (SLIDE_THEMES[i % SLIDE_THEMES.length] ?? "paper")}
          />
        ))}

        {/* last card: where to find more */}
        {github && (
          <a
            href={github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex w-full flex-col items-center justify-center gap-6 overflow-hidden rounded-[1.75rem] border border-line bg-paper p-8 text-center transition-colors duration-500 hover:bg-paper-deep"
          >
            <span className="label-mono text-ink/55">The end… for now</span>
            <Sticker pose="laptop" rotate={-8} className="w-28 lg:w-36" />
            <span className="text-3xl font-semibold leading-tight tracking-tight">
              More experiments on GitHub
              <FiArrowUpRight className="ml-1 inline transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </ProjectBook>
    </section>
  );
}
