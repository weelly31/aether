"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, User, Mail, Phone, MapPin, Calendar, Users, CheckCircle } from "lucide-react";

export default function BookingSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    date: "",
    travelers: "1",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="book" className="relative py-16 sm:py-24 md:py-32 bg-gradient-to-b from-[#0f0f1a] to-[#0a0a0f] overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/3 left-1/4 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-cyan-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4 sm:mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <Calendar className="w-3 sm:w-4 h-3 sm:h-4 text-cyan-400" />
              <span className="text-xs sm:text-sm text-cyan-400 font-medium">Book Your Journey</span>
            </motion.div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
              Ready to
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Make History?
              </span>
            </h2>

            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-400 mb-6 sm:mb-8 leading-relaxed">
              Your journey to the stars begins here. Fill out the form and our space travel
              specialists will contact you within 24 hours to discuss your cosmic adventure.
            </p>

            {/* Features */}
            <div className="space-y-3 sm:space-y-4">
              {[
                "Personal consultation with space travel experts",
                "Customized itinerary based on your preferences",
                "Comprehensive pre-flight training included",
                "Flexible payment plans available",
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-2 sm:gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-5 sm:w-6 h-5 sm:h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-3 sm:w-4 h-3 sm:h-4 text-cyan-400" />
                  </div>
                  <p className="text-xs sm:text-sm md:text-base text-gray-300">{feature}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} className="relative p-6 sm:p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl">
                <div className="space-y-4 sm:space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 sm:w-5 h-4 sm:h-5 text-gray-400" />
                      <input
                        required
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder="John Doe"
                        className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-2.5 text-sm bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:border-cyan-500 rounded-lg focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 sm:w-5 h-4 sm:h-5 text-gray-400" />
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="john@example.com"
                        className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-2.5 text-sm bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:border-cyan-500 rounded-lg focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 sm:w-5 h-4 sm:h-5 text-gray-400" />
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-2.5 text-sm bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:border-cyan-500 rounded-lg focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Destination */}
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
                      Preferred Destination *
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 sm:w-5 h-4 sm:h-5 text-gray-400 z-10" />
                      <select
                        required
                        value={formData.destination}
                        onChange={(e) => handleChange("destination", e.target.value)}
                        className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-2.5 text-sm bg-white/5 border border-white/10 text-white focus:border-cyan-500 rounded-lg focus:outline-none transition-colors appearance-none"
                      >
                        <option value="" className="bg-gray-900 text-gray-300">Select destination</option>
                        <option value="mars" className="bg-gray-900 text-white">Mars Colony</option>
                        <option value="moon" className="bg-gray-900 text-white">Lunar Base</option>
                        <option value="station" className="bg-gray-900 text-white">Space Station Alpha</option>
                      </select>
                    </div>
                  </div>

                  {/* Date & Travelers */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
                        Travel Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => handleChange("date", e.target.value)}
                        className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm bg-white/5 border border-white/10 text-white focus:border-cyan-500 rounded-lg focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
                        Travelers
                      </label>
                      <div className="relative">
                        <Users className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 sm:w-5 h-4 sm:h-5 text-gray-400 z-10" />
                        <select
                          value={formData.travelers}
                          onChange={(e) => handleChange("travelers", e.target.value)}
                          className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-2.5 text-sm bg-white/5 border border-white/10 text-white focus:border-cyan-500 rounded-lg focus:outline-none transition-colors appearance-none"
                        >
                          {[1, 2, 3, 4, 5, 6].map((num) => (
                            <option key={num} value={num.toString()} className="bg-gray-900 text-white">
                              {num} {num === 1 ? "Person" : "People"}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <button
                      type="submit"
                      className="w-full py-3 sm:py-4 md:py-6 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] transition-all text-sm sm:text-base"
                    >
                      Reserve Your Flight
                      <Send className="w-4 sm:w-5 h-4 sm:h-5" />
                    </button>
                  </motion.div>

                  <p className="text-xs text-gray-500 text-center">
                    By submitting, you agree to our Terms of Service and Privacy Policy
                  </p>
                </div>
              </form>
            ) : (
              <motion.div
                className="p-6 sm:p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl text-center"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <motion.div
                  className="w-16 sm:w-20 h-16 sm:h-20 mx-auto mb-4 sm:mb-6 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                >
                  <CheckCircle className="w-8 sm:w-10 h-8 sm:h-10 text-white" />
                </motion.div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">Reservation Received!</h3>
                <p className="text-xs sm:text-sm md:text-base text-gray-300 mb-4 sm:mb-6">
                  Thank you for choosing AETHER. Our team will contact you within 24 hours to
                  discuss your journey to the stars.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-white/10 hover:bg-white/20 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition-colors text-sm sm:text-base"
                >
                  Submit Another Request
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}