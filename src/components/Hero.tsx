"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.8 });

    if (headlineRef.current) {
      const words = headlineRef.current.innerText.split(" ");
      headlineRef.current.innerHTML = words
        .map((w) => `<span class="inline-block overflow-hidden"><span class="inline-block gsap-word">${w}&nbsp;</span></span>`)
        .join("");

      tl.to(
        headlineRef.current.querySelectorAll(".gsap-word"),
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.06,
          ease: "power3.out",
        },
        0
      );
    }

    if (subRef.current) {
      tl.to(
        subRef.current,
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        0.4
      );
    }

    if (ctaRef.current) {
      tl.to(
        ctaRef.current,
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        0.6
      );
    }
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] opacity-20">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-[#c9a96e]/20 to-transparent blur-[120px]" />
        </div>
      </div>

      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-[1px] h-[1px] rounded-full bg-[#c9a96e]/30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-8"
        >
          <span className="text-[#c9a96e] text-xs tracking-[0.3em] uppercase font-light">
            Professional Photography & Films
          </span>
        </motion.div>

        <h1
          ref={headlineRef}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light leading-[1.1] tracking-tight text-[#f5f0eb] mb-8"
          style={{ lineHeight: 1.05 }}
        >
          Capturing Stories Through Cinematic Photography & Film
        </h1>

        <p
          ref={subRef}
          className="text-base sm:text-lg md:text-xl text-[#6b6b6b] max-w-3xl mx-auto mb-12 font-light leading-relaxed opacity-0 translate-y-8"
        >
          Professional Photography, Videography, Commercial Advertising,
          Influencer Shoots, Brand Campaigns and Wedding Films.
        </p>

        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 opacity-0 translate-y-8"
        >
          <button
            onClick={() =>
              document
                .querySelector("#portfolio")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 py-4 bg-[#c9a96e] text-[#0a0a0a] text-sm tracking-[0.15em] uppercase font-medium hover:bg-[#dfc090] transition-all duration-300 cursor-pointer min-w-[200px]"
          >
            View Portfolio
          </button>
          <button
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 py-4 border border-[#c9a96e]/40 text-[#c9a96e] text-sm tracking-[0.15em] uppercase font-light hover:border-[#c9a96e] hover:bg-[#c9a96e]/5 transition-all duration-300 cursor-pointer min-w-[200px]"
          >
            Contact Me
          </button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[#6b6b6b] text-[10px] tracking-[0.3em] uppercase">
            Scroll
          </span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-[#c9a96e] to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
