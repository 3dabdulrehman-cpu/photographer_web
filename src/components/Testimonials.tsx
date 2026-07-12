"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Ayesha & Ahmed",
    role: "Wedding Clients",
    text: "Muhammad Fahad captured our wedding day with such elegance and emotion. Every photograph tells a story, and every film moment feels like a movie. Absolutely extraordinary work.",
  },
  {
    name: "Brand Vista Agency",
    role: "Commercial Client",
    text: "Working with Fahad transformed our brand campaign entirely. His creative vision and technical expertise resulted in visuals that exceeded all expectations and drove remarkable engagement.",
  },
  {
    name: "Sara Malik",
    role: "Fashion Influencer",
    text: "The content Fahad creates is simply world-class. His understanding of lighting, composition, and storytelling elevates every shoot to an art form. A true professional.",
  },
  {
    name: "Royal Textiles",
    role: "Brand Campaign",
    text: "Fahad's commercial work for our brand collection was exceptional. His ability to capture fabric textures and create aspirational imagery is unmatched in the industry.",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonials-header", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".testimonial-content", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="section-padding relative border-y border-[#1f1f1f]"
    >
      <div className="absolute inset-0 bg-[#111111]/30" />
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="testimonials-header text-center mb-16">
          <span className="text-[#c9a96e] text-xs tracking-[0.3em] uppercase font-light block mb-4">
            Client Stories
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-[#f5f0eb] mb-6">
            Testimonials
          </h2>
          <div className="w-16 h-[1px] bg-[#c9a96e] mx-auto" />
        </div>

        <div className="testimonial-content text-center min-h-[300px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="max-w-3xl"
            >
              <div className="text-[#c9a96e] text-5xl font-light mb-6 opacity-30">
                &ldquo;
              </div>
              <p className="text-[#a0a0a0] text-lg md:text-xl font-light leading-relaxed mb-8 italic">
                {testimonials[active].text}
              </p>
              <div className="w-8 h-[1px] bg-[#c9a96e] mx-auto mb-4" />
              <span className="text-[#f5f0eb] text-sm font-light tracking-wider block">
                {testimonials[active].name}
              </span>
              <span className="text-[#6b6b6b] text-xs tracking-[0.15em] uppercase mt-1 block">
                {testimonials[active].role}
              </span>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-3 mt-12">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-8 h-[2px] transition-all duration-300 cursor-pointer ${
                  i === active ? "bg-[#c9a96e]" : "bg-[#1f1f1f] hover:bg-[#c9a96e]/40"
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
