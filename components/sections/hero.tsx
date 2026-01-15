"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Play, Sparkles, Zap, Shield, Users } from "lucide-react";
import { Typewriter } from "@/components/ui/typewriter";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";
import { BorderBeam } from "@/components/lightswind/border-beam";
import { useRef, useState } from "react";

const stats = [
  { icon: Users, value: "10K+", label: "Active Users" },
  { icon: Zap, value: "99.9%", label: "Uptime" },
  { icon: Shield, value: "256-bit", label: "Encryption" },
];

export function Hero() {
  const { scrollToSection } = useSmoothScroll();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // 3D tilt effect for mockup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [4, -4]), {
    stiffness: 100,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-4, 4]), {
    stiffness: 100,
    damping: 30,
  });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col overflow-hidden pt-24 lg:pt-20 pb-8 lg:pb-12"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Primary gradient orb */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -left-20 lg:-top-40 lg:-left-40 w-[300px] lg:w-[600px] h-[300px] lg:h-[600px] bg-gradient-to-br from-yellow-500/20 via-amber-500/10 to-transparent rounded-full blur-3xl"
        />
        {/* Secondary gradient orb */}
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute -bottom-20 -right-20 lg:-bottom-40 lg:-right-40 w-[350px] lg:w-[700px] h-[350px] lg:h-[700px] bg-gradient-to-tl from-orange-500/20 via-amber-500/10 to-transparent rounded-full blur-3xl"
        />
        {/* Center glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] lg:w-[800px] h-[200px] lg:h-[400px] bg-gradient-radial from-yellow-500/5 via-transparent to-transparent blur-2xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-20 max-w-7xl mx-auto px-4 lg:px-6 text-center flex-1 flex flex-col justify-center">
        {/* Badge - Hidden on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:flex justify-center mb-8"
        ></motion.div>

        {/* Desktop: Original layout with inline typewriter */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:block text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight"
        >
          <span className="block text-white mb-2">Build the Future with</span>
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-500 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              AI-Powered
            </span>
            <motion.span
              className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            />
          </span>{" "}
          <Typewriter
            words={["Products", "Solutions", "Experiences", "Innovation"]}
            className="text-white inline whitespace-nowrap"
          />
        </motion.h1>

        {/* Mobile: Fixed height container for typewriter to prevent layout shift */}
        <div className="lg:hidden mb-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight">
              <span className="block text-white mb-1">Build the Future with</span>
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-500 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                  AI-Powered
                </span>
                <motion.span
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                />
              </span>
            </h1>
          </motion.div>
          
          {/* Typewriter in separate fixed-height container for mobile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-[44px] sm:h-[52px] flex items-center justify-center mt-2"
          >
            <span className="text-3xl sm:text-4xl font-bold text-white">
              <Typewriter
                words={["Products", "Solutions", "Experiences", "Innovation"]}
                className="inline"
              />
            </span>
          </motion.div>
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 lg:gap-4 mb-8 lg:mb-12"
        >
          <motion.button
            onClick={() => scrollToSection("contact")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-full sm:w-auto flex items-center justify-center gap-2 px-6 lg:px-8 h-12 lg:h-14 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold overflow-hidden text-sm lg:text-base"
          >
            <BorderBeam
              colorFrom="#0f62f1ff"
              borderThickness={2.3}
              colorTo="#06b6d4"
              size={60}
              duration={6}
              borderRadius={12}
            />
            <span>Get Started Free</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 h-12 lg:h-14 rounded-full border border-white/20 text-white hover:bg-white/5 hover:border-white/30 transition-all duration-300 group text-sm lg:text-base"
          >
            <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
              <Play className="w-3 h-3 lg:w-4 lg:h-4 fill-current ml-0.5" />
            </div>
            <span>Watch Demo</span>
          </motion.button>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-3 gap-2 lg:flex lg:flex-wrap lg:items-center lg:justify-center lg:gap-8 mb-8 lg:mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              className="flex flex-col lg:flex-row items-center gap-1 lg:gap-3 px-2 lg:px-4 py-2"
            >
              <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center border border-yellow-500/20">
                <stat.icon className="w-4 h-4 lg:w-5 lg:h-5 text-yellow-400" />
              </div>
              <div className="text-center lg:text-left">
                <div className="text-base lg:text-xl font-bold text-white">{stat.value}</div>
                <div className="text-[10px] lg:text-xs text-gray-500">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Floating Mockup - Desktop only */}
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onMouseEnter={() => setIsHovered(true)}
          className="relative mx-auto w-full max-w-5xl perspective-1000 hidden lg:block"
        >
          {/* Glow effect behind mockup */}
          <motion.div
            animate={{
              opacity: isHovered ? 0.8 : 0.5,
              scale: isHovered ? 1.02 : 1,
            }}
            transition={{ duration: 0.3 }}
            className="absolute -inset-4 bg-gradient-to-r from-yellow-500/30 via-amber-500/20 to-orange-500/30 rounded-3xl blur-2xl"
          />

          <motion.div
            style={{ rotateX, rotateY }}
            animate={{ y: isHovered ? 0 : [0, -8, 0] }}
            transition={{
              duration: 4,
              repeat: isHovered ? 0 : Infinity,
              ease: "easeInOut",
            }}
            className="relative preserve-3d"
          >
            {/* Browser Frame */}
            <div className="relative bg-gray-900/95 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl shadow-black/50 overflow-hidden">
              {/* Browser Header */}
              <div className="flex items-center gap-3 px-5 py-4 bg-gray-800/80 border-b border-white/5">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors cursor-pointer" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="flex items-center gap-2 bg-gray-700/50 rounded-lg px-4 py-2 max-w-md mx-auto">
                    <div className="w-4 h-4 rounded-full bg-green-500/80 flex items-center justify-center">
                      <Shield className="w-2.5 h-2.5 text-white" />
                    </div>
                    <span className="text-sm text-gray-400">
                      nexus-ai.dashboard.app
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer" />
                  <div className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer" />
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=90"
                  alt="AI Analytics Dashboard"
                  className="w-full h-full object-cover opacity-90"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-gray-900/20" />

                {/* Floating UI Elements */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                  className="absolute top-6 left-6 bg-black/60 backdrop-blur-md rounded-xl p-4 border border-white/10"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">AI Processing</div>
                      <div className="text-lg font-bold text-white">98.7%</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4, duration: 0.6 }}
                  className="absolute bottom-6 right-6 bg-black/60 backdrop-blur-md rounded-xl p-4 border border-white/10"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">
                        Tasks Completed
                      </div>
                      <div className="text-lg font-bold text-white">2,847</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Reflection effect */}
            <div className="absolute -bottom-16 left-4 right-4 h-16 bg-gradient-to-b from-white/5 to-transparent rounded-b-2xl blur-sm transform scale-y-[-1] opacity-30" />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator - Desktop only */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={() => scrollToSection("services")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 cursor-pointer group hidden lg:block"
        aria-label="Scroll to services"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2 group-hover:border-yellow-400/50 transition-colors"
        >
          <motion.div
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-gradient-to-b from-yellow-400 to-orange-400"
          />
        </motion.div>
      </motion.button>
    </section>
  );
}