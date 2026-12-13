import Doodle from "@/components/decor/Doodle";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillOrganizers } from "@/content/skills";
import SkillArchive from "./SkillArchive";

interface SkillsProps {
  index: number;
}

/**
 * The developer's skill archive: a maroon desk with a calendar-like grid,
 * and a wooden bookshelf per category with a book per technology.
 */
export default function Skills({ index }: SkillsProps) {
  return (
    <section id="skills" className="relative overflow-hidden bg-brand py-24 text-paper md:py-32">
      {/* calendar grid on the desk */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgb(243_241_236/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(243_241_236/0.07)_1px,transparent_1px)] [background-size:calc(100%/7)_7rem]"
      />
      <div className="container-page relative">
        <SectionHeading
          index={index}
          inverted
          label="Skill archive"
          title={
            <>
              My toolbox, <span className="accent text-brand-soft">filed by hand.</span>
              <Doodle variant="sparkle" className="ml-3 inline-block h-[0.5em] w-auto align-top text-brand-soft" />
            </>
          }
        />
        <SkillArchive organizers={skillOrganizers} />
      </div>
    </section>
  );
}
