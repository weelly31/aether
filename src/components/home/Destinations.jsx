"use client";
import React from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Users, ArrowUpRight } from "lucide-react";

const destinations = [
  {
    id: 1,
    name: "Mars Colony",
    tagline: "The Red Frontier",
    image: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?q=80&w=2074",
    duration: "180 Days",
    capacity: "12 Travelers",
    price: "From $5.2M",
    description: "Experience humanity's first permanent settlement on another planet.",
    color: "from-orange-500 to-red-600",
  },
  {
    id: 2,
    name: "Lunar Base",
    tagline: "Earth's Celestial Neighbor",
    image: "https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?q=80&w=2071",
    duration: "14 Days",
    capacity: "24 Travelers",
    price: "From $850K",
    description: "Walk where only 12 humans have walked before on our Moon.",
    color: "from-gray-400 to-slate-600",
  },
  {
    id: 3,
    name: "Space Station Alpha",
    tagline: "Orbital Luxury Resort",
    image: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=2071",
    duration: "7 Days",
    capacity: "48 Travelers",
    price: "From $450K",
    description: "Float in zero gravity while enjoying 5-star amenities.",
    color: "from-blue-500 to-cyan-600",
  },
];

export default function Destinations() {
  return (
    <section id="destinations" className="relative py-16 sm:py-24 md:py-32 bg-[#0a0a0f] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent" />
      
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
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4 sm:mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <MapPin className="w-3 sm:w-4 h-3 sm:h-4 text-cyan-400" />
            <span className="text-xs sm:text-sm text-cyan-400 font-medium">Our Destinations</span>
          </motion.div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
            Where Will You
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Explore Next?
            </span>
          </h2>
          
          <p className="text-xs sm:text-sm md:text-base lg:text-xl text-gray-400 max-w-2xl mx-auto px-2">
            Choose from our curated selection of cosmic destinations, each offering
            a unique and unforgettable experience.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 md:gap-6">
          {/* Large Featured Card - Mars */}
          <motion.div
            className="lg:col-span-8 lg:row-span-2 group relative overflow-hidden rounded-2xl sm:rounded-3xl cursor-pointer"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -8 }}
          >
            <div className="relative h-64 sm:h-80 md:h-96 lg:h-[600px]">
              <img
                src={destinations[0].image}
                alt={destinations[0].name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <motion.div
                  className="mb-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className={`inline-block px-4 py-1 bg-gradient-to-r ${destinations[0].color} text-white text-sm font-semibold rounded-full mb-4`}>
                    Most Popular
                  </span>
                </motion.div>
                
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-3">
                  {destinations[0].name}
                </h3>
                <p className="text-xl text-gray-300 mb-6">{destinations[0].tagline}</p>
                <p className="text-gray-400 mb-6 max-w-lg">{destinations[0].description}</p>
                
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center gap-2 text-gray-300">
                    <Clock className="w-5 h-5 text-cyan-400" />
                    <span className="text-sm">{destinations[0].duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <Users className="w-5 h-5 text-cyan-400" />
                    <span className="text-sm">{destinations[0].capacity}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Starting at</div>
                    <div className="text-3xl font-bold text-white">{destinations[0].price}</div>
                  </div>
                  <motion.button
                    className="px-6 py-3 bg-white text-black rounded-full font-semibold flex items-center gap-2 hover:bg-gray-100 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Explore
                    <ArrowUpRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Smaller Cards - Moon and Space Station */}
          {destinations.slice(1).map((destination, index) => (
            <motion.div
              key={destination.id}
              className="lg:col-span-4 group relative overflow-hidden rounded-3xl cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -8 }}
            >
              <div className="relative h-[400px]">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    {destination.name}
                  </h3>
                  <p className="text-gray-300 mb-4">{destination.tagline}</p>
                  
                  <div className="flex flex-col gap-2 mb-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-300">
                      <Clock className="w-4 h-4 text-cyan-400" />
                      <span>{destination.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <Users className="w-4 h-4 text-cyan-400" />
                      <span>{destination.capacity}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-bold text-white">{destination.price}</div>
                    <motion.div
                      className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
                      whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.3)" }}
                    >
                      <ArrowUpRight className="w-5 h-5 text-white" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}