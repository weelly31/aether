"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Rocket } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Metadata } from "next";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
        <meta name="description" content="AETHER - Luxury Space Tourism. Experience the ultimate journey beyond Earth." />
        <meta name="theme-color" content="#0a0a0f" />
        <title>AETHER - Space Tourism</title>
      </head>
      <body>
        <div className="min-h-screen bg-[#0a0a0f]">
          <style>{`
            :root {
              --primary-50: #f0f9ff;
              --primary-100: #e0f2fe;
              --primary-200: #bae6fd;
              --primary-300: #7dd3fc;
              --primary-400: #38bdf8;
              --primary-500: #0ea5e9;
              --primary-600: #0284c7;
              --primary-700: #0369a1;
              --primary-800: #075985;
              --primary-900: #0c4a6e;
              
              --accent-purple: #a855f7;
              --accent-teal: #14b8a6;
              --accent-pink: #ec4899;
            }

            html {
              scroll-behavior: smooth;
            }

            * {
              scroll-behavior: smooth;
            }

            body {
              overflow-x: hidden;
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
                'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
                sans-serif;
              -webkit-font-smoothing: antialiased;
              -moz-osx-font-smoothing: grayscale;
            }

            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-20px); }
            }

            .animate-float {
              animation: float 6s ease-in-out infinite;
            }

            @media (max-width: 640px) {
              body {
                font-size: 14px;
              }
            }
          `}</style>

          {/* Navigation */}
          <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
              mounted && scrolled
                ? "bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/10"
                : "bg-transparent"
            }`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
              <div className="flex items-center justify-between">
                <motion.div
                  className="flex items-center gap-2 sm:gap-3 cursor-pointer"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="w-8 sm:w-10 h-8 sm:h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
                    <Rocket className="w-4 sm:w-6 h-4 sm:h-6 text-white" />
                  </div>
                  <span className="text-lg sm:text-2xl font-bold text-white tracking-tight">
                    AETHER
                  </span>
                </motion.div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-6 lg:gap-8">
                  {["Destinations", "Experiences", "Testimonials", "Book"].map((item) => (
                    <button
                      key={item}
                      onClick={() => scrollToSection(item.toLowerCase())}
                      className="text-gray-300 hover:text-white transition-colors text-xs sm:text-sm font-medium"
                    >
                      {item}
                    </button>
                  ))}
                  <button
                    onClick={() => scrollToSection("book")}
                    className="px-4 sm:px-6 py-2 sm:py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-full font-medium transition-all transform hover:scale-105 text-xs sm:text-sm"
                  >
                    Reserve Flight
                  </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden text-white p-2"
                >
                  {mobileMenuOpen ? <X className="w-5 sm:w-6 h-5 sm:h-6" /> : <Menu className="w-5 sm:w-6 h-5 sm:h-6" />}
                </button>
              </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="md:hidden bg-[#0a0a0f]/95 backdrop-blur-xl border-t border-white/10"
                >
                  <div className="px-4 sm:px-6 py-3 sm:py-4 space-y-3 sm:space-y-4">
                    {["Destinations", "Experiences", "Testimonials", "Book"].map((item) => (
                      <button
                        key={item}
                        onClick={() => scrollToSection(item.toLowerCase())}
                        className="block w-full text-left text-gray-300 hover:text-white transition-colors py-2 text-xs sm:text-sm"
                      >
                        {item}
                      </button>
                    ))}
                    <button
                      onClick={() => scrollToSection("book")}
                      className="w-full px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-medium text-xs sm:text-sm"
                    >
                      Reserve Flight
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.nav>

          {/* Main Content */}
          <main className="pt-14 sm:pt-16 md:pt-20">{children}</main>

          {/* Footer */}
          <footer className="bg-[#0a0a0f] border-t border-white/10 py-8 sm:py-10 md:py-12">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
                <div>
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <div className="w-8 sm:w-10 h-8 sm:h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
                      <Rocket className="w-4 sm:w-6 h-4 sm:h-6 text-white" />
                    </div>
                    <span className="text-lg sm:text-xl font-bold text-white">AETHER</span>
                  </div>
                  <p className="text-gray-400 text-xs sm:text-sm">
                    Redefining luxury travel beyond Earth's boundaries.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-white font-semibold mb-3 sm:mb-4 text-xs sm:text-sm lg:text-base">Explore</h3>
                  <ul className="space-y-1 sm:space-y-2">
                    <li><button onClick={() => scrollToSection("destinations")} className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors">Destinations</button></li>
                    <li><button onClick={() => scrollToSection("experiences")} className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors">Experiences</button></li>
                    <li><button onClick={() => scrollToSection("testimonials")} className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors">Testimonials</button></li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-3 sm:mb-4 text-xs sm:text-sm lg:text-base">Company</h3>
                  <ul className="space-y-1 sm:space-y-2">
                    <li><a href="#" className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors">About Us</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors">Careers</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors">Press</a></li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-3 sm:mb-4 text-xs sm:text-sm lg:text-base">Legal</h3>
                  <ul className="space-y-1 sm:space-y-2">
                    <li><a href="#" className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors">Privacy Policy</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors">Terms of Service</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors">Safety</a></li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6 sm:pt-8">
                <p className="text-center text-gray-500 text-xs sm:text-sm">
                  © 2025 AETHER Space Tourism. All rights reserved.
                </p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
