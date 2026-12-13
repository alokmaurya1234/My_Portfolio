"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { navItems, profile } from "@/content/profile";
import { DURATION, EASE_OUT_EXPO, STAGGER } from "@/lib/motion";
import SocialIcon from "@/components/ui/SocialIcon";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

/** Full-screen menu for phones and tablets. */
export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  // Close with Escape and stop the page scrolling behind the menu
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-paper px-6 pb-10 pt-28 lg:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: DURATION.base, ease: EASE_OUT_EXPO }}
        >
          <nav aria-label="Mobile">
            <ul className="space-y-2">
              {navItems.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + index * STAGGER, duration: DURATION.base, ease: EASE_OUT_EXPO }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={onClose}
                    className="block border-b border-line py-3 text-4xl font-bold tracking-[-0.03em]"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center justify-between">
            <a href={`mailto:${profile.email}`} className="text-sm font-medium underline underline-offset-4">
              {profile.email}
            </a>
            <div className="flex gap-4">
              {profile.socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                  <SocialIcon name={social.icon} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
