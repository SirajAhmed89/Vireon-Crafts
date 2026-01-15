"use client";

import { motion } from "framer-motion";
import { ThreeDScrollTriggerContainer, ThreeDScrollTriggerRow } from "@/components/lightswind/3d-scroll-trigger";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO",
    company: "TechVentures Inc",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
    content: "Vireon Crafts transformed our data processing capabilities. Their ML models reduced analysis time by 80%.",
  },
  {
    name: "Michael Roberts",
    role: "CEO", 
    company: "HealthFirst",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
    content: "The AI diagnostic system they built has revolutionized our patient care approach. We've seen 40% improvement.",
  },
  {
    name: "Emily Watson",
    role: "VP Engineering",
    company: "FinanceFlow", 
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
    content: "Working with Vireon Crafts was seamless from start to finish. They understood our requirements perfectly.",
  },
  {
    name: "David Kim",
    role: "Director of Innovation",
    company: "RetailMax",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face", 
    content: "The computer vision system they implemented has transformed our inventory management completely.",
  },
  {
    name: "Lisa Rodriguez",
    role: "Head of Data Science",
    company: "CloudTech",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=face",
    content: "Their predictive analytics platform increased our forecast accuracy by 85%. ROI was evident quickly.",
  },
  {
    name: "James Wilson", 
    role: "CTO",
    company: "StartupHub",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&crop=face",
    content: "Vireon Crafts' natural language processing solution revolutionized our customer support operations.",
  },
  {
    name: "Rachel Thompson",
    role: "Chief Data Officer",
    company: "DataCorp",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=face",
    content: "Their machine learning algorithms helped us identify market trends 3 months ahead of competitors.",
  },
  {
    name: "Alex Martinez",
    role: "VP Technology",
    company: "InnovateLabs",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop&crop=face",
    content: "The AI automation they delivered reduced our operational costs by 60% while improving quality.",
  },
  {
    name: "Priya Patel",
    role: "Head of AI",
    company: "FutureTech",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=80&h=80&fit=crop&crop=face",
    content: "Vireon Crafts' deep learning models achieved 95% accuracy on our most challenging classification tasks.",
  },
  {
    name: "Robert Chang",
    role: "Chief Innovation Officer",
    company: "SmartSolutions",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=80&h=80&fit=crop&crop=face",
    content: "Their recommendation engine increased our user engagement by 150% and boosted revenue significantly.",
  },
  {
    name: "Maria Gonzalez",
    role: "Director of Analytics",
    company: "InsightCorp",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=80&h=80&fit=crop&crop=face",
    content: "The real-time analytics dashboard they built gives us actionable insights within seconds of data arrival.",
  },
  {
    name: "Kevin Park",
    role: "Head of Product",
    company: "NextGen AI",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
    content: "Their AI-powered chatbot handles 80% of customer queries automatically with human-like responses.",
  },
];

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div className="px-3 md:px-4 py-3 md:py-4 bg-gray-100 text-gray-900 rounded-lg mx-1 md:mx-2 w-[260px] md:w-[300px] flex-shrink-0 flex flex-col">
      <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover flex-shrink-0"
        />
        <div className="min-w-0 flex-1">
          <div className="font-semibold text-gray-900 text-xs md:text-sm leading-tight">
            {testimonial.name}
          </div>
          <div className="text-gray-600 text-[10px] md:text-xs leading-tight">
            {testimonial.role} • {testimonial.company}
          </div>
        </div>
      </div>
      <div className="flex-1">
        <p className="text-gray-700 text-xs md:text-sm leading-relaxed whitespace-normal">
          "{testimonial.content}"
        </p>
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-16 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-900/5 to-transparent"></div>
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-full mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full backdrop-blur-md bg-black/30 border border-yellow-500/30 text-yellow-400 font-semibold mb-3 md:mb-4 text-base md:text-lg md:bg-transparent md:border-0 md:backdrop-blur-none md:p-0">Client Success Stories</span>
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
            <span className="inline-block px-2 py-1 md:p-0 rounded-lg backdrop-blur-md bg-black/20 md:bg-transparent md:backdrop-blur-none">
              Trusted by
              <span className="bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                {" "}Industry Leaders
              </span>
            </span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-base md:text-lg leading-relaxed px-2">
            Discover how we've transformed businesses with cutting-edge AI solutions.
          </p>
        </motion.div>

        <ThreeDScrollTriggerContainer>
          <ThreeDScrollTriggerRow baseVelocity={3} direction={1}>
            {testimonials.slice(0, 4).map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </ThreeDScrollTriggerRow>
        </ThreeDScrollTriggerContainer>

        <div className="mt-6">
          <ThreeDScrollTriggerContainer>
            <ThreeDScrollTriggerRow baseVelocity={2.5} direction={-1}>
              {testimonials.slice(4, 8).map((testimonial, index) => (
                <TestimonialCard key={`row2-${index}`} testimonial={testimonial} />
              ))}
            </ThreeDScrollTriggerRow>
          </ThreeDScrollTriggerContainer>
        </div>

        <div className="mt-6">
          <ThreeDScrollTriggerContainer>
            <ThreeDScrollTriggerRow baseVelocity={3.5} direction={1}>
              {testimonials.slice(8, 12).map((testimonial, index) => (
                <TestimonialCard key={`row3-${index}`} testimonial={testimonial} />
              ))}
            </ThreeDScrollTriggerRow>
          </ThreeDScrollTriggerContainer>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-10 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto"
        >
          {[
            { value: "98%", label: "Client Satisfaction" },
            { value: "500+", label: "Projects Delivered" },
            { value: "50+", label: "AI Models Built" },
            { value: "24/7", label: "Support Available" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-1 md:mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400 text-xs md:text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
