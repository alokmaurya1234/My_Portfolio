import type { ReactNode } from "react";
import { FiArrowUpRight } from "react-icons/fi";

type Variant = "solid" | "outline" | "light";

interface ArrowLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  /** opens in a new tab (for links to other websites) */
  external?: boolean;
}

const VARIANTS: Record<Variant, string> = {
  solid: "bg-ink text-paper hover:bg-brand",
  outline: "border border-ink/25 text-ink hover:border-brand hover:text-brand",
  light: "bg-paper text-ink hover:bg-brand hover:text-paper",
};

/** Pill-shaped link with an arrow that nudges on hover. Used for every call to action. */
export default function ArrowLink({ href, children, variant = "solid", external = false }: ArrowLinkProps) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 ${VARIANTS[variant]}`}
    >
      {children}
      <FiArrowUpRight
        aria-hidden="true"
        className="transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
