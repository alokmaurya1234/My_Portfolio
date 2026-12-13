"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { navItems, profile } from "@/content/profile";
import useActiveSection from "@/hooks/useActiveSection";
import MobileMenu from "./MobileMenu";

/** How far (px) the page scrolls before the header gets its background */
const SCROLLED_AFTER = 24;

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeId = useActiveSection(navItems.map((item) => item.id));
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > SCROLLED_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
          isScrolled || isMenuOpen ? "border-b border-line bg-paper/85 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <div className="container-page flex h-18 items-center justify-between">
          <a href="#top" className="flex items-center gap-3" aria-label={`${profile.name}, back to top`}>
            <Image src="/images/brand/am-logo.png" alt="" width={502} height={240} preload className="h-7 w-auto md:h-8" />
            <span className="hidden text-nav font-semibold tracking-tight sm:inline">{profile.name}</span>
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative py-2 text-nav font-medium transition-colors duration-300 hover:text-brand ${isActive ? "text-brand" : "text-ink/80"}`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-brand transition-transform duration-500 ease-out-expo ${isActive ? "scale-x-100" : "scale-x-0"}`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <a
            href="#contact"
            className="hidden rounded-full bg-ink px-6 py-3 text-nav font-medium text-paper transition-colors duration-300 hover:bg-brand lg:inline-block"
          >
            Let&apos;s talk
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="-mr-2 p-2 lg:hidden"
          >
            {isMenuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>
      </header>

      <MobileMenu open={isMenuOpen} onClose={closeMenu} />
    </>
  );
}
