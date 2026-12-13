import type { SkillStatus } from "@/types/content";

/**
 * Small shape that shows a skill's status without relying on colour alone:
 * filled = shipped, half = built, ring = exploring.
 */
export default function StatusMark({ status, className = "" }: { status: SkillStatus; className?: string }) {
  const shape: Record<SkillStatus, string> = {
    shipped: "bg-current",
    built: "bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)] ring-1 ring-current",
    exploring: "ring-1 ring-current",
  };
  return <span aria-hidden="true" className={`inline-block h-2 w-2 shrink-0 rounded-full ${shape[status]} ${className}`} />;
}
