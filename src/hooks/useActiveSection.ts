"use client";

import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently in the middle of the screen,
 * so the navigation can highlight it.
 */
export default function useActiveSection(ids: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);
  const idsKey = ids.join(",");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      // only the band in the middle 20% of the screen counts
      { rootMargin: "-40% 0px -40% 0px" },
    );

    for (const id of idsKey.split(",")) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, [idsKey]);

  return activeId;
}
