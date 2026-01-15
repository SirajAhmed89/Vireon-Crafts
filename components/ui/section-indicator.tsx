"use client";

import { motion } from "framer-motion";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";

const sections = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

export function SectionIndicator() {
  const { scrollToSection, activeSection } = useSmoothScroll();

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3"
    >
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => scrollToSection(section.id)}
          className="group relative flex items-center justify-end"
          aria-label={`Go to ${section.label}`}
        >
          {/* Label tooltip */}
          <span className="absolute right-6 px-3 py-1 rounded-lg bg-black/80 backdrop-blur-sm text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            {section.label}
          </span>

          {/* Dot indicator */}
          <motion.div
            className="relative w-3 h-3 rounded-full border-2 transition-colors duration-300"
            style={{
              borderColor: activeSection === section.id ? "#F4D941" : "rgba(255,255,255,0.3)",
              backgroundColor: activeSection === section.id ? "#F4D941" : "transparent",
            }}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
          >
            {activeSection === section.id && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute inset-0 rounded-full bg-yellow-400"
                initial={false}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </motion.div>
        </button>
      ))}

      {/* Progress line */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-white/10 -z-10" />
    </motion.div>
  );
}
