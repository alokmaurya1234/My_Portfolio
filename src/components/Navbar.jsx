import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Projects", id: "projects" },
  { name: "Reels", id: "reels" },
  { name: "Services", id: "services" },
  { name: "Process", id: "process" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Phone menu: close it with the Escape key, and stop the page scrolling behind it
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Adds a subtle blur/shadow to the navbar when you scroll down
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Automatically detects which section is currently on the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      // Triggers when a section crosses the middle of the screen
      { rootMargin: "-40% 0px -40% 0px" } 
    );

    navLinks.forEach((link) => {
      const section = document.getElementById(link.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  // Smooth scroll function for when you click a link
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    setIsMenuOpen(false);
    document.body.style.overflow = ""; // unlock scrolling right away so the scroll below can happen
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#F3F1EC]/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-24 flex items-center justify-between">
        
        {/* LOGO */}
        <a 
          href="#home" 
          onClick={(e) => handleScrollTo(e, "home")}
          className="text-4xl text-[#811111] font-bold cursor-pointer"
          style={{ fontFamily: "Cormorant Garamond" }}
        >
          AM
        </a>

        {/* DESKTOP LINKS - Dots completely removed */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={`#${link.id}`}
              onClick={(e) => handleScrollTo(e, link.id)}
              className="relative flex flex-col items-center group cursor-pointer"
            >
              <span 
                className={`text-sm font-medium transition-colors duration-300 ${
                  activeSection === link.id ? "text-[#811111]" : "text-gray-900 group-hover:text-[#811111]"
                }`}
              >
                {link.name}
              </span>
            </a>
          ))}
        </div>

        {/* LET'S TALK BUTTON */}
        <button 
          onClick={(e) => handleScrollTo(e, "contact")}
          className="hidden md:flex items-center gap-2 bg-[#811111] text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all hover:bg-white hover:text-[#811111] border border-transparent hover:border-[#811111]"
        >
          Let's Talk <FiArrowUpRight size={16} />
        </button>

        {/* PHONE / TABLET MENU BUTTON */}
        <button
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          className="lg:hidden relative z-50 p-2 -mr-2 text-[#111]"
        >
          {isMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>

      </div>
    </nav>

      {/* PHONE / TABLET MENU PANEL (outside <nav>, because the nav's blur effect would trap a full-screen panel inside it) */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden fixed inset-0 z-40 bg-[#F3F1EC] flex flex-col items-center justify-center gap-6"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.id}`}
                onClick={(e) => handleScrollTo(e, link.id)}
                className={`text-3xl ${activeSection === link.id ? "text-[#811111]" : "text-[#111]"}`}
                style={{ fontFamily: "Cormorant Garamond" }}
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={(e) => handleScrollTo(e, "contact")}
              className="mt-4 flex items-center gap-2 bg-[#811111] text-white px-8 py-3 rounded-full text-sm font-bold"
            >
              Let's Talk <FiArrowUpRight size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}