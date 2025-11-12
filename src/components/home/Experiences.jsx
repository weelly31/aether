"use client";
import React from "react";
import { motion } from "framer-motion";
import { Telescope, Dumbbell, Utensils, Camera, Gamepad2, Sparkles } from "lucide-react";

const experiences = [
  {
    icon: Telescope,
    title: "Cosmic Observatory",
    description: "Witness celestial phenomena through state-of-the-art telescopes with expert astronomers.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Dumbbell,
    title: "Zero-G Fitness",
    description: "Experience revolutionary workouts in a weightless environment with personal trainers.",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Utensils,
    title: "Gourmet Space Dining",
    description: "Savor Michelin-star cuisine prepared by renowned chefs in zero gravity.",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Camera,
    title: "Space Photography",
    description: "Capture breathtaking images of Earth and cosmos with professional equipment.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Gamepad2,
    title: "VR Space Exploration",
    description: "Pilot virtual spacecraft and explore distant galaxies in immersive simulations.",
    color: "from-indigo-500 to-purple-500",
  },
  {
    icon: Sparkles,
    title: "Spacewalk Experience",
    description: "Take a guided EVA (extravehicular activity) and float among the stars.",
    color: "from-yellow-500 to-orange-500",
  },
];

export default function Experiences() {
  return (
    <section id="experiences" className="relative py-16 sm:py-24 md:py-32 bg-gradient-to-b from-[#0a0a0f] to-[#0f0f1a] overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full mb-4 sm:mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="w-3 sm:w-4 h-3 sm:h-4 text-purple-400" />
            <span className="text-xs sm:text-sm text-purple-400 font-medium">Premium Experiences</span>
          </motion.div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
            Curated for
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Unforgettable Moments
            </span>
          </h2>
          
          <p className="text-xs sm:text-sm md:text-base lg:text-xl text-gray-400 max-w-2xl mx-auto px-2">
            Every journey includes exclusive activities designed to make your space adventure
            extraordinary and memorable.
          </p>
        </motion.div>

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div
                className="relative h-full p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden cursor-pointer"
                whileHover={{ y: -8, borderColor: "rgba(255,255,255,0.2)" }}
                transition={{ duration: 0.3 }}
              >
                {/* Gradient Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${experience.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                {/* Icon */}
                <motion.div
                  className={`relative w-14 h-14 mb-6 bg-gradient-to-br ${experience.color} rounded-xl flex items-center justify-center`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <experience.icon className="w-7 h-7 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="relative text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-white group-hover:to-gray-300 transition-all">
                  {experience.title}
                </h3>
                
                <p className="relative text-gray-400 leading-relaxed">
                  {experience.description}
                </p>

                {/* Hover Arrow */}
                <motion.div
                  className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={{ x: -10 }}
                  whileHover={{ x: 0 }}
                >
                  <div className={`w-10 h-10 bg-gradient-to-br ${experience.color} rounded-full flex items-center justify-center`}>
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <p className="text-gray-400 mb-6">All experiences included in your journey package</p>
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById("book")?.scrollIntoView({ behavior: "smooth" })}
          >
            Start Your Journey
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}