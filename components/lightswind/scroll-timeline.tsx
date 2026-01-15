"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { cn } from "../../lib/utils";
import { Calendar, ExternalLink } from "lucide-react";

// Custom GitHub icon to avoid deprecated lucide icon
const GitHubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

export interface TimelineEvent {
  id?: string;
  year: string;
  title: string;
  subtitle?: string;
  description: string;
  icon?: React.ReactNode;
  color?: string;
  image?: string;
  tags?: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface ScrollTimelineProps {
  events: TimelineEvent[];
  title?: string;
  subtitle?: string;
  animationOrder?: "sequential" | "staggered" | "simultaneous";
  cardAlignment?: "alternating" | "left" | "right";
  lineColor?: string;
  activeColor?: string;
  progressIndicator?: boolean;
  cardVariant?: "default" | "elevated" | "outlined" | "filled";
  cardEffect?: "none" | "glow" | "shadow" | "bounce";
  parallaxIntensity?: number;
  progressLineWidth?: number;
  progressLineCap?: "round" | "square";
  dateFormat?: "text" | "badge";
  className?: string;
  revealAnimation?: "fade" | "slide" | "scale" | "flip" | "none";
  connectorStyle?: "dots" | "line" | "dashed";
  perspective?: boolean;
  darkMode?: boolean;
  smoothScroll?: boolean;
}

const DEFAULT_EVENTS: TimelineEvent[] = [
  {
    year: "2024",
    title: "E-Commerce Platform",
    subtitle: "Full-Stack Development",
    description: "Modern e-commerce solution with Next.js, Stripe integration, and real-time inventory management.",
    tags: ["Next.js", "TypeScript", "Stripe"],
  },
];

export const ScrollTimeline = ({
  events = DEFAULT_EVENTS,
  title = "Timeline",
  subtitle = "Scroll to explore the journey",
  animationOrder = "sequential",
  cardAlignment = "alternating",
  lineColor = "bg-primary/30",
  progressIndicator = true,
  cardVariant = "default",
  cardEffect = "none",
  parallaxIntensity = 0.2,
  progressLineWidth = 3,
  progressLineCap = "round",
  dateFormat = "badge",
  revealAnimation = "fade",
  className = "",
  connectorStyle = "line",
}: ScrollTimelineProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [passedIndices, setPassedIndices] = useState<Set<number>>(new Set());
  const timelineRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const progressHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      const progress = v * events.length;
      const newIndex = Math.floor(progress);
      
      if (newIndex !== activeIndex && newIndex >= 0 && newIndex < events.length) {
        setActiveIndex(newIndex);
      }

      // Track which cards the timeline has passed
      const newPassedIndices = new Set<number>();
      for (let i = 0; i < events.length; i++) {
        if (progress >= i + 0.5) { // Card is "passed" when progress is halfway through it
          newPassedIndices.add(i);
        }
      }
      setPassedIndices(newPassedIndices);
    });
    return () => unsubscribe();
  }, [scrollYProgress, events.length, activeIndex]);

  const getCardVariants = (index: number) => {
    const baseDelay =
      animationOrder === "simultaneous"
        ? 0
        : animationOrder === "staggered"
        ? index * 0.15
        : index * 0.25;

    const initialStates = {
      fade: { opacity: 0, y: 40 },
      slide: {
        x: cardAlignment === "left" ? -80 : cardAlignment === "right" ? 80 : index % 2 === 0 ? -80 : 80,
        opacity: 0,
      },
      scale: { scale: 0.85, opacity: 0 },
      flip: { rotateY: 90, opacity: 0 },
      none: { opacity: 1 },
    };

    return {
      initial: initialStates[revealAnimation],
      whileInView: {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotateY: 0,
        transition: {
          duration: 0.6,
          delay: baseDelay,
          ease: [0.25, 0.1, 0.25, 1.0] as [number, number, number, number],
        },
      },
      viewport: { once: false, margin: "-80px" },
    };
  };

  const getConnectorClasses = () => {
    const baseClasses = cn("absolute left-1/2 transform -translate-x-1/2", lineColor);
    switch (connectorStyle) {
      case "dots":
        return cn(baseClasses, "w-1 rounded-full");
      case "dashed":
        return cn(baseClasses, `w-[${progressLineWidth}px]`, "[mask-image:linear-gradient(to_bottom,black_33%,transparent_33%,transparent_66%,black_66%)] [mask-size:1px_12px]");
      case "line":
      default:
        return cn(baseClasses, `w-[${progressLineWidth}px]`);
    }
  };

  const getCardClasses = (index: number) => {
    const alignmentClassesDesktop =
      cardAlignment === "alternating"
        ? index % 2 === 0
          ? "lg:mr-[calc(50%+24px)]"
          : "lg:ml-[calc(50%+24px)]"
        : cardAlignment === "left"
        ? "lg:mr-auto lg:ml-0"
        : "lg:ml-auto lg:mr-0";

    return cn(
      "relative z-30 w-full lg:w-[calc(50%-40px)]",
      alignmentClassesDesktop,
      "px-2 md:px-0" // Add padding on mobile
    );
  };

  const getCardStyles = (index: number, isHovered: boolean) => {
    const variantStyles = {
      default: "bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-slate-900/95 border border-slate-700/50",
      elevated: "bg-gradient-to-br from-slate-900/98 via-slate-800/95 to-slate-900/98 border border-slate-600/40",
      outlined: "bg-slate-900/60 backdrop-blur-xl border-2 border-primary/30",
      filled: "bg-gradient-to-br from-primary/15 via-primary/10 to-primary/5 border border-primary/30",
    };

    const effectStyles = {
      none: "",
      glow: isHovered ? "shadow-[0_0_40px_rgba(234,179,8,0.25),0_0_80px_rgba(234,179,8,0.1)]" : "",
      shadow: isHovered ? "shadow-2xl shadow-black/40" : "shadow-lg shadow-black/20",
      bounce: "",
    };

    return cn(
      "rounded-2xl overflow-hidden transition-all duration-500 ease-out",
      variantStyles[cardVariant],
      effectStyles[cardEffect],
      isHovered && "border-yellow-500/50"
    );
  };

  return (
    <div
      ref={scrollRef}
      className={cn("relative min-h-screen w-full overflow-hidden", className)}
    >
      {/* Header Section */}
      <div className="text-center py-12 md:py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-3 md:px-4 py-1 md:py-1.5 mb-4 md:mb-6 text-xs md:text-sm font-medium bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-full text-yellow-400 backdrop-blur-md md:backdrop-blur-none">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-4 md:mb-6">
            <span className="inline-block px-2 py-1 md:p-0 rounded-lg backdrop-blur-md bg-black/20 md:bg-transparent md:backdrop-blur-none bg-gradient-to-r from-white via-yellow-100 to-white bg-clip-text text-transparent">
              {title}
            </span>
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed px-2">
            {subtitle}
          </p>
        </motion.div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 pb-16 md:pb-32">
        <div className="relative mx-auto">
          {/* Background Timeline Line - Hidden on mobile */}
          <div className={cn(getConnectorClasses(), "h-full absolute top-0 z-10 opacity-30 hidden lg:block")} />

          {/* Animated Progress Line - Hidden on mobile */}
          {progressIndicator && (
            <>
              <motion.div
                className="absolute top-0 z-10 hidden lg:block"
                style={{
                  height: progressHeight,
                  width: progressLineWidth,
                  left: "50%",
                  transform: "translateX(-50%)",
                  borderRadius: progressLineCap === "round" ? "9999px" : "0px",
                  background: "linear-gradient(to bottom, #fbbf24, #f59e0b, #ea580c)",
                  boxShadow: "0 0 20px rgba(251,191,36,0.5), 0 0 40px rgba(245,158,11,0.3)",
                }}
              />
              {/* Glowing Head - Hidden on mobile */}
              <motion.div
                className="absolute z-20 hidden lg:block"
                style={{
                  top: progressHeight,
                  left: "50%",
                  translateX: "-50%",
                  translateY: "-50%",
                }}
              >
                <motion.div
                  className="w-6 h-6 rounded-full"
                  style={{
                    background: "radial-gradient(circle, rgba(251,191,36,0.9) 0%, rgba(245,158,11,0.5) 40%, transparent 70%)",
                    boxShadow: "0 0 20px 6px rgba(251,191,36,0.6), 0 0 40px 12px rgba(245,158,11,0.3)",
                  }}
                  animate={{ scale: [1, 1.4, 1], opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
            </>
          )}

          {/* Timeline Events */}
          <div className="relative z-20">
            {events.map((event, index) => {
              const yOffset = useTransform(
                smoothProgress,
                [0, 1],
                [parallaxIntensity * 80, -parallaxIntensity * 80]
              );
              const isHovered = hoveredIndex === index;
              const isPassed = passedIndices.has(index);
              const isActive = index <= activeIndex;
              const shouldShowHoverEffect = isHovered || isPassed;

              return (
                <div
                  key={event.id || index}
                  ref={(el) => { timelineRefs.current[index] = el; }}
                  className={cn(
                    "relative flex items-center mb-8 md:mb-24 py-2 md:py-4",
                    "flex-col lg:flex-row",
                    cardAlignment === "alternating"
                      ? index % 2 === 0
                        ? "lg:justify-start"
                        : "lg:flex-row-reverse lg:justify-start"
                      : cardAlignment === "left"
                      ? "lg:justify-start"
                      : "lg:flex-row-reverse lg:justify-start"
                  )}
                >
                  {/* Timeline Node - Hidden on mobile */}
                  <div className="absolute top-1/2 transform -translate-y-1/2 z-30 left-1/2 -translate-x-1/2 hidden lg:block">
                    <motion.div
                      className={cn(
                        "w-5 h-5 rounded-full border-[3px] flex items-center justify-center transition-all duration-500",
                        isActive
                          ? "border-yellow-400 bg-yellow-400/20"
                          : "border-slate-600 bg-slate-900"
                      )}
                      animate={isActive ? {
                        scale: [1, 1.2, 1],
                        boxShadow: [
                          "0 0 0px rgba(251,191,36,0)",
                          "0 0 20px rgba(251,191,36,0.6)",
                          "0 0 0px rgba(251,191,36,0)",
                        ],
                      } : {}}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                      {isActive && (
                        <motion.div
                          className="w-2 h-2 rounded-full bg-yellow-400"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </motion.div>
                  </div>

                  {/* Card */}
                  <motion.div
                    className={cn(getCardClasses(index), "mt-4 lg:mt-0")}
                    variants={getCardVariants(index)}
                    initial="initial"
                    whileInView="whileInView"
                    viewport={{ once: false, margin: "-80px" }}
                    style={parallaxIntensity > 0 ? { y: yOffset } : undefined}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <motion.div
                      className={getCardStyles(index, shouldShowHoverEffect)}
                      animate={{
                        y: shouldShowHoverEffect ? -8 : 0,
                        scale: shouldShowHoverEffect ? 1.02 : 1,
                      }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    >
                      {/* Image Section */}
                      {event.image && (
                        <div className="relative h-40 md:h-52 overflow-hidden group">
                          <motion.img
                            src={event.image}
                            alt={event.title}
                            className="w-full h-full object-cover"
                            animate={{ scale: shouldShowHoverEffect ? 1.1 : 1 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                          
                          {/* Hover Overlay */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-t from-yellow-500/20 to-transparent"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: shouldShowHoverEffect ? 1 : 0 }}
                            transition={{ duration: 0.3 }}
                          />

                          {/* Year Badge on Image */}
                          <div className="absolute top-4 left-4">
                            <motion.span
                              className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-yellow-500 to-orange-500 text-slate-900 shadow-lg"
                              animate={{ scale: shouldShowHoverEffect ? 1.05 : 1 }}
                              transition={{ duration: 0.3 }}
                            >
                              {event.icon}
                              {event.year}
                            </motion.span>
                          </div>

                          {/* Action Buttons */}
                          <motion.div
                            className="absolute top-4 right-4 flex gap-2"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: shouldShowHoverEffect ? 1 : 0, y: shouldShowHoverEffect ? 0 : -10 }}
                            transition={{ duration: 0.3 }}
                          >
                            {event.liveUrl && (
                              <a
                                href={event.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors"
                              >
                                <ExternalLink className="w-4 h-4 text-white" />
                              </a>
                            )}
                            {event.githubUrl && (
                              <a
                                href={event.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors"
                              >
                                <GitHubIcon className="w-4 h-4 text-white" />
                              </a>
                            )}
                          </motion.div>
                        </div>
                      )}

                      {/* Content Section */}
                      <div className="p-4 md:p-6">
                        {!event.image && dateFormat === "badge" && (
                          <div className="flex items-center mb-3">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 text-yellow-400">
                              {event.icon || <Calendar className="h-4 w-4 mr-2" />}
                              {event.year}
                            </span>
                          </div>
                        )}

                        <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 text-white group-hover:text-yellow-400 transition-colors">
                          {event.title}
                        </h3>

                        {event.subtitle && (
                          <p className="text-yellow-400/80 font-medium mb-2 md:mb-3 text-xs md:text-sm uppercase tracking-wider">
                            {event.subtitle}
                          </p>
                        )}

                        <p className="text-slate-400 mb-4 md:mb-5 leading-relaxed line-clamp-3 text-sm md:text-base">
                          {event.description}
                        </p>

                        {/* Tags */}
                        {event.tags && event.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 md:gap-2">
                            {event.tags.map((tag, tagIndex) => (
                              <motion.span
                                key={tagIndex}
                                className="px-2 md:px-3 py-1 md:py-1.5 rounded-lg text-[10px] md:text-xs font-medium bg-slate-800/80 text-slate-300 border border-slate-700/50 hover:border-yellow-500/50 hover:text-yellow-400 transition-all duration-300 cursor-default"
                                whileHover={{ scale: 1.05, y: -2 }}
                              >
                                {tag}
                              </motion.span>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
