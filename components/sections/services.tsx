"use client";

import { motion } from "framer-motion";
import { InteractiveGradient } from "@/components/lightswind/interactive-gradient-card";
import { Brain, Cpu, LineChart, MessageSquare, Shield, Zap } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "Machine Learning",
    description: "Custom ML models tailored to your business needs. From predictive analytics to recommendation systems that drive intelligent decision-making.",
    color: "#F4D941",
    glowColor: "#f7e26e",
  },
  {
    icon: MessageSquare,
    title: "Natural Language Processing",
    description: "Advanced NLP solutions for chatbots, sentiment analysis, and text understanding that enhance customer interactions.",
    color: "#F0AE3B",
    glowColor: "#f4c471",
  },
  {
    icon: Cpu,
    title: "Computer Vision",
    description: "Image recognition, object detection, and visual AI systems for automation, quality control, and actionable insights.",
    color: "#EC8235",
    glowColor: "#f2a873",
  },
  {
    icon: LineChart,
    title: "Predictive Analytics",
    description: "Data-driven forecasting and trend analysis to anticipate market changes and optimize business strategies.",
    color: "#e96e16",
    glowColor: "#ee8b44",
  },
  {
    icon: Shield,
    title: "AI Security & Compliance",
    description: "Robust AI systems with built-in security protocols, privacy protection, and regulatory compliance frameworks.",
    color: "#c1a60b",
    glowColor: "#f1cf0e",
  },
  {
    icon: Zap,
    title: "Enterprise AI Integration",
    description: "Seamless integration of AI capabilities into existing enterprise infrastructure with minimal disruption.",
    color: "#bb5811",
    glowColor: "#e96e16",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function Services() {
  return (
    <section id="services" className="relative py-16 md:py-32 overflow-hidden">
      {/* Background with top fade effect */}
      <div className="absolute inset-0 bg-[#0a0a12]" />
      <div 
        className="absolute inset-x-0 top-0 h-40 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, #0a0a12 100%)"
        }}
      />
      {/* Subtle glow accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full backdrop-blur-md bg-black/30 border border-yellow-500/30 text-yellow-400 font-medium mb-3 md:mb-4 text-sm md:text-base md:bg-transparent md:border-0 md:backdrop-blur-none md:p-0">Our Services</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6">
            <span className="inline md:inline px-2 py-1 md:p-0 rounded-lg backdrop-blur-md bg-black/20 md:bg-transparent md:backdrop-blur-none">
              AI Solutions That
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                {" "}Drive Results
              </span>
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg px-2">
            We offer comprehensive AI services designed to transform your business
            operations and unlock new possibilities.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <InteractiveGradient
                color={service.color}
                glowColor={service.glowColor}
                followMouse={true}
                hoverOnly={false}
                intensity={40}
                borderRadius="0.75rem"
                className="p-5 md:p-8 h-full min-h-[280px] md:min-h-[340px] bg-white/98 dark:bg-gray-900/98 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4 md:mb-6">
                    <div 
                      className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center shadow-sm"
                      style={{ backgroundColor: service.color }}
                    >
                      <service.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600"></div>
                  </div>
                  
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-2 md:mb-3 leading-tight">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed flex-1 text-xs md:text-sm font-medium">
                    {service.description}
                  </p>
                  
                  <div className="mt-4 md:mt-6 pt-3 md:pt-4 border-t border-gray-100 dark:border-gray-800">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] md:text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                        AI Solution
                      </span>
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${service.color}20` }}
                      >
                        <div 
                          className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full"
                          style={{ backgroundColor: service.color }}
                        ></div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </InteractiveGradient>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
