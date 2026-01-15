"use client";

import { motion } from "framer-motion";
import { BorderBeam } from "@/components/lightswind/border-beam";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email Us",
    value: "hello@vireoncrafts.com",
    description: "We'll respond within 24 hours",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+1 (555) 123-4567",
    description: "Mon-Fri from 9am to 6pm",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "San Francisco, CA",
    description: "Innovation Hub, Tech District",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "9:00 AM - 6:00 PM",
    description: "Pacific Time (PT)",
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-16 md:py-32 overflow-hidden"
    style={{
          background: "#0a0a12 100%"
        }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-900/20 via-slate-950 to-slate-950" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-30" />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-yellow-500/5 to-transparent rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 mb-4 md:mb-6"
          >
            <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-yellow-400" />
            <span className="text-yellow-400 font-medium text-xs md:text-sm">
              Get In Touch
            </span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-4 md:mb-6">
            <span className="inline-block px-2 py-1 md:p-0 rounded-lg backdrop-blur-md bg-black/20 md:bg-transparent md:backdrop-blur-none">
              Let&apos;s Build Something
              <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                {" "}Extraordinary Together
              </span>
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed px-2">
            Ready to transform your business with cutting-edge AI solutions?
            We&apos;re here to turn your vision into reality.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-12">
          {/* Contact Form - Takes 3 columns */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <div className="relative backdrop-blur-xl bg-black/40 border border-white/10 rounded-2xl md:rounded-3xl p-5 md:p-8 lg:p-10 overflow-hidden">
              {/* Decorative gradient border effect */}
              <div className="absolute inset-0 rounded-2xl md:rounded-3xl bg-gradient-to-br from-yellow-500/20 via-transparent to-orange-500/20 opacity-50" />
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6 md:mb-8">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                    <Send className="w-4 h-4 md:w-5 md:h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-white">
                      Send us a message
                    </h3>
                    <p className="text-gray-400 text-xs md:text-sm">
                      We&apos;ll get back to you within 24 hours
                    </p>
                  </div>
                </div>

                <form className="space-y-4 md:space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                    <div className="group">
                      <label className="block text-gray-300 text-xs md:text-sm font-medium mb-1.5 md:mb-2">
                        First Name
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          className="w-full px-4 md:px-5 py-3 md:py-4 rounded-lg md:rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 focus:bg-white/10 transition-all duration-300 text-sm md:text-base"
                          placeholder="John"
                        />
                        <div className="absolute inset-0 rounded-lg md:rounded-xl bg-gradient-to-r from-yellow-500/0 to-orange-500/0 group-focus-within:from-yellow-500/10 group-focus-within:to-orange-500/10 pointer-events-none transition-all duration-300" />
                      </div>
                    </div>
                    <div className="group">
                      <label className="block text-gray-300 text-xs md:text-sm font-medium mb-1.5 md:mb-2">
                        Last Name
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          className="w-full px-4 md:px-5 py-3 md:py-4 rounded-lg md:rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 focus:bg-white/10 transition-all duration-300 text-sm md:text-base"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="group">
                    <label className="block text-gray-300 text-xs md:text-sm font-medium mb-1.5 md:mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 md:px-5 py-3 md:py-4 rounded-lg md:rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 focus:bg-white/10 transition-all duration-300 text-sm md:text-base"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="group">
                    <label className="block text-gray-300 text-xs md:text-sm font-medium mb-1.5 md:mb-2">
                      Project Type
                    </label>
                    <select className="w-full px-4 md:px-5 py-3 md:py-4 rounded-lg md:rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-yellow-500/50 focus:bg-white/10 transition-all duration-300 cursor-pointer text-sm md:text-base">
                      <option value="" className="bg-gray-900">
                        Select a service
                      </option>
                      <option value="ml" className="bg-gray-900">
                        Machine Learning Solutions
                      </option>
                      <option value="nlp" className="bg-gray-900">
                        Natural Language Processing
                      </option>
                      <option value="cv" className="bg-gray-900">
                        Computer Vision
                      </option>
                      <option value="analytics" className="bg-gray-900">
                        Predictive Analytics
                      </option>
                      <option value="consulting" className="bg-gray-900">
                        AI Consulting
                      </option>
                      <option value="other" className="bg-gray-900">
                        Other
                      </option>
                    </select>
                  </div>

                  <div className="group">
                    <label className="block text-gray-300 text-xs md:text-sm font-medium mb-1.5 md:mb-2">
                      Your Message
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 md:px-5 py-3 md:py-4 rounded-lg md:rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 focus:bg-white/10 transition-all duration-300 resize-none text-sm md:text-base"
                      placeholder="Tell us about your project, goals, and timeline..."
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="relative w-full flex items-center justify-center gap-2 md:gap-3 h-12 md:h-14 rounded-lg md:rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold overflow-hidden text-sm md:text-base"
                  >
                    <BorderBeam
                      colorFrom="#0f62f1ff"
                      borderThickness={2.3}
                      colorTo="#06b6d4"
                      size={60}
                      duration={6}
                      borderRadius={12}
                    />
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                  </motion.button>
                </form>
              </div>
            </div>
          </motion.div>

          {/* Contact Info Cards - Takes 2 columns */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 grid grid-cols-2 lg:flex lg:flex-col gap-3 md:gap-4"
          >
            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -2 }}
                className="group relative backdrop-blur-xl bg-black/30 border border-white/10 rounded-xl md:rounded-2xl p-4 md:p-6 overflow-hidden cursor-pointer"
              >
                {/* Hover gradient effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/0 to-orange-500/0 group-hover:from-yellow-500/10 group-hover:to-orange-500/10 transition-all duration-500" />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500/0 group-hover:via-yellow-500/50 to-transparent transition-all duration-500" />

                <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-start gap-2 lg:gap-4 text-center lg:text-left">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-yellow-500/30 transition-colors">
                    <item.icon className="w-4 h-4 md:w-5 md:h-5 text-yellow-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-gray-400 text-xs md:text-sm mb-0.5 md:mb-1">
                      {item.label}
                    </div>
                    <div className="text-white font-semibold text-sm md:text-lg mb-0.5 md:mb-1 truncate">
                      {item.value}
                    </div>
                    <div className="text-gray-500 text-[10px] md:text-sm hidden sm:block">
                      {item.description}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Map/Location Card - Hidden on mobile grid, shown on lg */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="relative col-span-2 lg:col-span-1 min-h-[150px] md:min-h-[200px] lg:flex-1 rounded-xl md:rounded-2xl overflow-hidden border border-white/10 backdrop-blur-xl bg-black/30"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-orange-500/5" />
              <div className="absolute inset-0 bg-[linear-gradient(rgba(244,217,65,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(244,217,65,0.03)_1px,transparent_1px)] bg-[size:30px_30px]" />

              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="relative inline-block mb-3 md:mb-4">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 flex items-center justify-center">
                      <MapPin className="w-5 h-5 md:w-7 md:h-7 text-yellow-400" />
                    </div>
                    <div className="absolute inset-0 rounded-full bg-yellow-500/20 animate-ping" />
                  </div>
                  <p className="text-white font-medium text-sm md:text-base">
                    San Francisco, California
                  </p>
                  <p className="text-gray-500 text-xs md:text-sm">
                    Innovation Hub, Tech District
                  </p>
                </motion.div>
              </div>

              {/* Decorative dots */}
              <div className="absolute top-3 md:top-4 right-3 md:right-4 flex gap-1">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-yellow-500/50" />
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-orange-500/50" />
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-white/20" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
