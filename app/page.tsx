"use client";

import { Spotlight } from "@/components/ui/spotlight";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { About } from "@/components/sections/about";
import { Work } from "@/components/sections/work";
import { Testimonials } from "@/components/sections/testimonials";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import InteractiveGridBackground from "@/components/lightswind/interactive-grid-background";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { SectionIndicator } from "@/components/ui/section-indicator";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <main className="relative min-h-screen bg-[#030014]">
        {/* Background Effects */}
        <Spotlight />
        
        {/* Gradient Overlay */}
        <div className="fixed inset-0 bg-gradient-to-b from-amber-900/10 via-transparent to-orange-900/10 pointer-events-none z-0" />
        
        {/* Interactive Grid Background for Navbar + Hero */}
        <div className="fixed top-0 left-0 right-0 z-[5]" style={{ height: '100vh' }}>
          <InteractiveGridBackground
            gridSize={40}
            gridColor="#d1d5db"
            darkGridColor="#1f2937"
            effectColor="rgba(244, 217, 65, 0.5)"
            darkEffectColor="rgba(244, 217, 65, 0.5)"
            trailLength={5}
            glow
            glowRadius={30}
            showFade
            fadeIntensity={25}
            idleRandomCount={5}
            className="w-full h-full"
          />
        </div>
        
        {/* Section Navigation Indicator */}
        <SectionIndicator />
        
        {/* Content */}
        <div className="relative z-10">
          <Navbar />
          <Hero />
          <Services />
          <About />
          <Work />
          <Testimonials />
          <Contact />
          <Footer />
        </div>
      </main>
    </SmoothScrollProvider>
  );
}
