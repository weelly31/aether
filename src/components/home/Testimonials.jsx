"use client";
import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Sarah Chen",
    role: "Astrophysicist",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
    content: "The lunar experience exceeded all expectations. Walking on the Moon's surface was a dream I never thought I'd achieve. AETHER's attention to detail and safety protocols made me feel secure throughout.",
    rating: 5,
    destination: "Lunar Base",
  },
  {
    name: "Marcus Rodriguez",
    role: "Tech Entrepreneur",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
    content: "Space Station Alpha was absolutely incredible. The zero-gravity experience combined with luxury amenities created memories that will last a lifetime. The crew was exceptional.",
    rating: 5,
    destination: "Space Station Alpha",
  },
  {
    name: "Emily Thompson",
    role: "Artist & Photographer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200",
    content: "As a photographer, capturing Earth from orbit was surreal. The colors, the curvature, the silence of space - it changed my perspective on life and art forever. Thank you, AETHER.",
    rating: 5,
    destination: "Space Station Alpha",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-16 sm:py-24 md:py-32 bg-[#0f0f1a] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-cyan-500/5 via-transparent to-purple-500/5" />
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
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full mb-4 sm:mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Star className="w-3 sm:w-4 h-3 sm:h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-xs sm:text-sm text-yellow-400 font-medium">Traveler Stories</span>
          </motion.div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
            What Our
            <br />
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Explorers Say
            </span>
          </h2>
          
          <p className="text-xs sm:text-sm md:text-base lg:text-xl text-gray-400 max-w-2xl mx-auto px-2">
            Real experiences from those who've ventured beyond Earth with AETHER.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <motion.div
                className="relative h-full p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden"
                whileHover={{ y: -8, borderColor: "rgba(255,255,255,0.2)" }}
                transition={{ duration: 0.3 }}
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 opacity-10">
                  <Quote className="w-16 h-16 text-white" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-300 leading-relaxed mb-8 relative z-10">
                  "{testimonial.content}"
                </p>

                {/* Destination Badge */}
                <div className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-6">
                  <span className="text-xs text-cyan-400 font-medium">{testimonial.destination}</span>
                </div>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <motion.img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-white/20"
                    whileHover={{ scale: 1.1 }}
                  />
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.role}</div>
                  </div>
                </div>

                {/* Gradient Glow on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          className="mt-12 sm:mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 p-4 sm:p-6 md:p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {[
            { value: "4.9/5", label: "Average Rating" },
            { value: "500+", label: "Happy Travelers" },
            { value: "98%", label: "Would Recommend" },
            { value: "12+", label: "Missions Completed" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="text-center"
              whileHover={{ y: -5 }}
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-1 sm:mb-2">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}