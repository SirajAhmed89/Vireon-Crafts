"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { CheckCircle2, Users, Award, Globe, Brain, Cpu, Sparkles, Zap } from "lucide-react";

const features = [
  "Industry-leading AI expertise",
  "End-to-end project delivery",
  "Scalable & secure solutions",
  "24/7 dedicated support",
];

const stats = [
  { icon: Users, value: "150+", label: "Team Members" },
  { icon: Award, value: "50+", label: "Awards Won" },
  { icon: Globe, value: "30+", label: "Countries Served" },
];

// Floating icons to replace emojis
const floatingIcons = [
  { Icon: Brain, position: "top-0 left-0", gradient: "from-yellow-500 to-amber-600", delay: 0 },
  { Icon: Zap, position: "top-10 right-0", gradient: "from-orange-500 to-red-500", delay: 0.5 },
  { Icon: Cpu, position: "bottom-10 left-10", gradient: "from-amber-500 to-yellow-600", delay: 1 },
  { Icon: Sparkles, position: "bottom-0 right-10", gradient: "from-orange-400 to-amber-500", delay: 1.5 },
];

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [rotation, setRotation] = useState({ x: -20, y: 0 });
  const [autoRotation, setAutoRotation] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  // Check for mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-rotation animation
  useEffect(() => {
    let animationFrameId: number;
    
    const animate = () => {
      if (!isDragging) {
        setAutoRotation(prev => prev + 0.3);
      }
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animationFrameId = requestAnimationFrame(animate);
    
    return () => cancelAnimationFrame(animationFrameId);
  }, [isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isMobile) return;
    e.preventDefault();
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || isMobile) return;
    
    const deltaX = e.clientX - dragStartRef.current.x;
    const deltaY = e.clientY - dragStartRef.current.y;
    
    setRotation(prev => ({
      x: prev.x - deltaY * 0.5,
      y: prev.y + deltaX * 0.5,
    }));
    
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.touches[0].clientX - dragStartRef.current.x;
    const deltaY = e.touches[0].clientY - dragStartRef.current.y;
    
    setRotation(prev => ({
      x: prev.x - deltaY * 0.3,
      y: prev.y + deltaX * 0.3,
    }));
    
    dragStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return (
    <section id="about" ref={containerRef} className="relative py-16 md:py-32 overflow-hidden">
      <motion.div
        style={!isMobile ? { y, opacity } : undefined}
        className="absolute top-0 right-0 w-1/2 h-full hidden lg:block"
      >
        <div className="absolute top-20 right-20 w-72 h-72 bg-yellow-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-40 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Logo */}
            <div className="mb-6 md:mb-8">
              <img 
                src="logo.png" 
                alt="Vireon Crafts Logo" 
                className="h-12 md:h-16 lg:h-20 w-auto"
              />
            </div>
            
            <span className="inline-block px-3 py-1 rounded-full backdrop-blur-md bg-black/30 border border-yellow-500/30 text-yellow-400 font-medium mb-4 text-sm md:text-base md:bg-transparent md:border-0 md:backdrop-blur-none md:p-0">About Us</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6 leading-tight">
              <span className="inline-block px-2 py-1 md:p-0 rounded-lg backdrop-blur-md bg-black/20 md:bg-transparent md:backdrop-blur-none">
                We Build the Future of
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                  {" "}Intelligent Technology
                </span>
              </span>
            </h2>
            <p className="text-gray-400 text-base md:text-lg mb-6 md:mb-8 leading-relaxed">
              Founded in 2020, Vireon Crafts has grown from a small startup to a global
              leader in AI product development. We combine cutting-edge research
              with practical business applications to deliver solutions that matter.
            </p>

            <div className="space-y-3 md:space-y-4 mb-8 md:mb-10">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                  <span className="text-gray-300 text-sm md:text-base">{feature}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-6 md:gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-yellow-400 mx-auto mb-2" />
                  <div className="text-xl md:text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-gray-500 text-xs md:text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-first lg:order-last"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="relative aspect-square max-w-xs md:max-w-lg mx-auto">
              <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: '1000px' }}>
                <div 
                  ref={cubeRef}
                  className="relative w-56 h-56 cursor-grab active:cursor-grabbing select-none touch-none"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y + autoRotation}deg)`,
                  }}
                  onMouseDown={handleMouseDown}
                >
                  {/* Front face */}
                  <div 
                    className="absolute w-full h-full rounded-xl pointer-events-none"
                    style={{
                      transform: 'translateZ(112px)',
                      background: 'linear-gradient(135deg, rgba(234, 179, 8, 0.15) 0%, rgba(249, 115, 22, 0.1) 100%)',
                      border: '1px solid rgba(234, 179, 8, 0.4)',
                      boxShadow: 'inset 0 0 30px rgba(234, 179, 8, 0.1)',
                      backdropFilter: 'blur(8px)',
                    }}
                  />
                  {/* Back face */}
                  <div 
                    className="absolute w-full h-full rounded-xl pointer-events-none"
                    style={{
                      transform: 'translateZ(-112px) rotateY(180deg)',
                      background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.15) 0%, rgba(234, 179, 8, 0.1) 100%)',
                      border: '1px solid rgba(249, 115, 22, 0.4)',
                      boxShadow: 'inset 0 0 30px rgba(249, 115, 22, 0.1)',
                      backdropFilter: 'blur(8px)',
                    }}
                  />
                  {/* Right face */}
                  <div 
                    className="absolute w-full h-full rounded-xl pointer-events-none"
                    style={{
                      transform: 'rotateY(90deg) translateZ(112px)',
                      background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.15) 0%, rgba(234, 179, 8, 0.1) 100%)',
                      border: '1px solid rgba(251, 191, 36, 0.4)',
                      boxShadow: 'inset 0 0 30px rgba(251, 191, 36, 0.1)',
                      backdropFilter: 'blur(8px)',
                    }}
                  />
                  {/* Left face */}
                  <div 
                    className="absolute w-full h-full rounded-xl pointer-events-none"
                    style={{
                      transform: 'rotateY(-90deg) translateZ(112px)',
                      background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(249, 115, 22, 0.1) 100%)',
                      border: '1px solid rgba(245, 158, 11, 0.4)',
                      boxShadow: 'inset 0 0 30px rgba(245, 158, 11, 0.1)',
                      backdropFilter: 'blur(8px)',
                    }}
                  />
                  {/* Top face */}
                  <div 
                    className="absolute w-full h-full rounded-xl pointer-events-none"
                    style={{
                      transform: 'rotateX(90deg) translateZ(112px)',
                      background: 'linear-gradient(135deg, rgba(234, 179, 8, 0.2) 0%, rgba(251, 191, 36, 0.15) 100%)',
                      border: '1px solid rgba(234, 179, 8, 0.5)',
                      boxShadow: 'inset 0 0 30px rgba(234, 179, 8, 0.15)',
                      backdropFilter: 'blur(8px)',
                    }}
                  />
                  {/* Bottom face */}
                  <div 
                    className="absolute w-full h-full rounded-xl pointer-events-none"
                    style={{
                      transform: 'rotateX(-90deg) translateZ(112px)',
                      background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.1) 0%, rgba(234, 179, 8, 0.05) 100%)',
                      border: '1px solid rgba(249, 115, 22, 0.3)',
                      boxShadow: 'inset 0 0 30px rgba(249, 115, 22, 0.05)',
                      backdropFilter: 'blur(8px)',
                    }}
                  />
                  {/* Inner glow */}
                  <div 
                    className="absolute inset-8 rounded-lg pointer-events-none"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: 'translateZ(50px)',
                      background: 'radial-gradient(circle, rgba(234, 179, 8, 0.3) 0%, transparent 70%)',
                      filter: 'blur(20px)',
                    }}
                  />
                </div>
              </div>

              {/* Floating Icons - Replace emojis with Lucide icons */}
              {floatingIcons.map(({ Icon, position, gradient, delay }, index) => (
                <motion.div
                  key={index}
                  className={`absolute ${position}`}
                  animate={{ y: [0, -15, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                    delay,
                  }}
                >
                  <div className={`w-14 h-14 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-7 h-7 md:w-10 md:h-10 text-white" />
                  </div>
                </motion.div>
              ))}

              {/* Drag hint */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-gray-500 text-xs">
                <span className="md:hidden">Drag to rotate</span>
                <span className="hidden md:inline">Click and drag to rotate the cube</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}