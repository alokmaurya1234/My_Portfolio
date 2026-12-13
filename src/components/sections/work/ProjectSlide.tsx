import Image from "next/image";
import ArrowLink from "@/components/ui/ArrowLink";
import type { Project } from "@/types/content";

export type SlideTheme = "paper" | "ink" | "brand";

interface ProjectSlideProps {
  project: Project;
  /** label like "02.1" shown in the corner */
  number: string;
  theme: SlideTheme;
}

const THEMES: Record<SlideTheme, { slide: string; muted: string; line: string; tag: string; button: "solid" | "light" }> = {
  paper: { slide: "bg-paper-deep text-ink", muted: "text-ink/65", line: "border-line", tag: "border-ink/20", button: "solid" },
  ink: { slide: "bg-ink text-paper", muted: "text-paper/65", line: "border-line-light", tag: "border-paper/25", button: "light" },
  brand: { slide: "bg-brand text-paper", muted: "text-paper/75", line: "border-line-light", tag: "border-paper/30", button: "light" },
};

/** One project, presented as a slide in the horizontal deck. */
export default function ProjectSlide({ project, number, theme }: ProjectSlideProps) {
  const colors = THEMES[theme];
  const isInProgress = project.status === "in-progress";

  return (
    <article
      className={`relative grid w-full overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-30px_rgba(17,17,17,0.5)] lg:grid-cols-12 ${colors.slide}`}
    >
      {/* Visual side (on top on phones) */}
      <div className="relative order-first min-h-52 sm:min-h-64 lg:order-last lg:col-span-7 lg:min-h-0">
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1024px) 45vw, 86vw"
            className="object-cover object-left-top"
          />
        ) : (
          <InProgressVisual title={project.title} />
        )}
        {isInProgress && (
          <span className="label-mono absolute right-5 top-5 rounded-full bg-paper px-4 py-2 text-ink">● In development</span>
        )}
      </div>

      {/* Text side */}
      <div className="flex flex-col p-6 md:p-8 lg:col-span-5 lg:p-9 short:lg:p-7">
        <div className={`label-mono flex justify-between border-b pb-4 ${colors.line} ${colors.muted}`}>
          <span>{number}</span>
          <span>{project.category}</span>
        </div>

        <h3 className="mt-6 text-h3 font-semibold short:lg:mt-4">{project.title}</h3>
        <p className={`mt-4 leading-relaxed short:lg:mt-3 short:lg:line-clamp-3 ${colors.muted}`}>{project.summary}</p>

        <dl className={`label-mono mt-6 grid grid-cols-2 gap-4 border-t pt-4 short:lg:hidden ${colors.line}`}>
          <div>
            <dt className={colors.muted}>Year</dt>
            <dd className="mt-1">{project.year}</dd>
          </div>
          <div>
            <dt className={colors.muted}>Role</dt>
            <dd className="mt-1">{project.role}</dd>
          </div>
        </dl>

        {project.stack.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2 short:lg:mt-4" aria-label="Built with">
            {project.stack.map((tech) => (
              <li key={tech} className={`rounded-full border px-3 py-1 text-xs font-medium ${colors.tag}`}>
                {tech}
              </li>
            ))}
          </ul>
        )}

        {project.links && (
          <div className="mt-auto flex flex-wrap gap-3 pt-8 short:lg:pt-5">
            {project.links.live && (
              <ArrowLink href={project.links.live} variant={colors.button} external>
                Visit site
              </ArrowLink>
            )}
            {project.links.code && (
              <ArrowLink href={project.links.code} variant={colors.button} external>
                Code
              </ArrowLink>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

/** Typographic placeholder for projects that have no screenshot yet. */
function InProgressVisual({ title }: { title: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-end overflow-hidden bg-brand-dark p-8 [background-image:repeating-linear-gradient(-45deg,transparent_0_22px,rgb(243_241_236/0.05)_22px_24px)]"
    >
      <span className="text-[clamp(5rem,12vw,12rem)] font-bold leading-[0.75] tracking-[-0.07em] text-paper/15">{title}</span>
    </div>
  );
}
