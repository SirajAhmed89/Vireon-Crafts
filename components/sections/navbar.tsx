"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";
import Image from "next/image";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "Services", id: "services" },
  { name: "About", id: "about" },
  { name: "Work", id: "work" },
  { name: "Testimonials", id: "testimonials" },
  { name: "Contact", id: "contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollToSection, activeSection } = useSmoothScroll();

  const handleNavClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    scrollToSection(sectionId);
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-3 md:px-6 py-3 md:py-4"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative backdrop-blur-xl bg-black/30 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={(e) => handleNavClick(e, "home")}
              className="flex-shrink-0"
            >
              <div className="relative">
                <img 
                  src="logo.png" 
                  alt="Vireon Crafts Logo" 
                  className="h-8 md:h-10 lg:h-12 w-auto"
                />
              </div>
            </button>

            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.name}
                  onClick={(e) => handleNavClick(e, link.id)}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={cn(
                    "relative group transition-colors text-sm lg:text-base",
                    activeSection === link.id ? "text-white" : "text-gray-300 hover:text-white"
                  )}
                >
                  {link.name}
                  <motion.span
                    className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-yellow-500 to-orange-500"
                    initial={{ width: 0 }}
                    animate={{ width: activeSection === link.id ? "100%" : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-500 to-orange-500 group-hover:w-full transition-all duration-300" />
                </motion.button>
              ))}
            </div>

            <button
              onClick={(e) => handleNavClick(e, "contact")}
              className="hidden md:block px-4 lg:px-6 py-2 lg:py-2.5 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-medium hover:shadow-lg hover:shadow-yellow-500/25 transition-shadow text-sm lg:text-base"
            >
              Get Started
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white p-1.5"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          <motion.div
            initial={false}
            animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
            className={cn("md:hidden overflow-hidden", !isOpen && "pointer-events-none")}
          >
            <div className="pt-4 pb-2 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={cn(
                    "block w-full text-left py-2.5 px-2 rounded-lg transition-colors text-sm",
                    activeSection === link.id ? "text-yellow-400 bg-yellow-400/10" : "text-gray-300 hover:text-white hover:bg-white/5"
                  )}
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={(e) => handleNavClick(e, "contact")}
                className="w-full mt-3 px-6 py-2.5 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-medium text-sm"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.nav>
  );
}
