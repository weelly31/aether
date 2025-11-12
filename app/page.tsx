import React from "react";
import Hero from "../src/components/home/Hero";
import Destinations from "../src/components/home/Destinations";
import Experiences from "../src/components/home/Experiences";
import Testimonials from "../src/components/home/Testimonials";
import BookingSection from "../src/components/home/BookingSection";

export default function Home() {
  return (
    <div className="relative">
      <Hero />
      <Destinations />
      <Experiences />
      <Testimonials />
      <BookingSection />
    </div>
  );
}