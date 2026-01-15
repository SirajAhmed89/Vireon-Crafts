"use client";

import { createContext, useContext, useEffect, useRef, useState, ReactNode } from "react";
import Lenis from "lenis";

interface SmoothScrollContextType {
  lenis: Lenis | null;
  scrollToSection: (sectionId: string) => void;
  activeSection: string;
  isMobile: boolean;
}

const SmoothScrollContext = createContext<SmoothScrollContextType>({
  lenis: null,
  scrollToSection: () => {},
  activeSection: "home",
  isMobile: false,
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

const sections = ["home", "services", "about", "work", "testimonials", "contact"];

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState("home");
  const [isMobile, setIsMobile] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024 || 'ontouchstart' in window;
      setIsMobile(mobile);
      return mobile;
    };
    
    const mobile = checkMobile();
    window.addEventListener('resize', checkMobile);

    // Only initialize Lenis on desktop
    if (!mobile) {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });

      lenisRef.current = lenis;

      // RAF loop
      function raf(time: number) {
        lenis.raf(time);
        rafRef.current = requestAnimationFrame(raf);
      }
      rafRef.current = requestAnimationFrame(raf);

      // Track active section with Lenis
      lenis.on("scroll", handleScroll);
    } else {
      // For mobile, use native scroll listener
      window.addEventListener('scroll', handleScroll, { passive: true });
    }

    // Track active section
    function handleScroll() {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          const sectionTop = rect.top + scrollY;
          const sectionHeight = element.offsetHeight;

          if (
            scrollY >= sectionTop - windowHeight * 0.4 &&
            scrollY < sectionTop + sectionHeight - windowHeight * 0.4
          ) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    }

    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('resize', checkMobile);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      if (lenisRef.current && !isMobile) {
        lenisRef.current.scrollTo(element, {
          offset: 0,
          duration: 1.5,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
      } else {
        // Native smooth scroll for mobile
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <SmoothScrollContext.Provider
      value={{
        lenis: lenisRef.current,
        scrollToSection,
        activeSection,
        isMobile,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
