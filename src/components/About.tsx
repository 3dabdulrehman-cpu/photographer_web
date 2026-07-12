"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  { label: "Photographer", icon: "01" },
  { label: "Videographer", icon: "02" },
  { label: "Creative Director", icon: "03" },
  { label: "Commercial Creator", icon: "04" },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "center center",
          scrub: 1,
        },
        x: -60,
        opacity: 0,
      });

      gsap.from(imageRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "center center",
          scrub: 1,
        },
        x: 60,
        opacity: 0,
      });

      gsap.from(".about-highlight", {
        scrollTrigger: {
          trigger: ".about-highlights",
          start: "top 80%",
          end: "bottom 60%",
          scrub: 1,
        },
        y: 40,
        opacity: 0,
        stagger: 0.15,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding relative"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div ref={textRef}>
            <span className="text-[#c9a96e] text-xs tracking-[0.3em] uppercase font-light block mb-4">
              About Me
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-[#f5f0eb] mb-6 leading-tight">
              Muhammad Fahad
            </h2>
            <div className="w-16 h-[1px] bg-[#c9a96e] mb-8" />
            <p className="text-[#a0a0a0] font-light leading-relaxed mb-6 text-base">
              With a passion for visual storytelling that spans over a decade, I
              have dedicated my career to capturing the essence of every moment.
              From the intimacy of wedding ceremonies to the bold narratives of
              commercial campaigns, my lens translates emotions into timeless
              imagery.
            </p>
            <p className="text-[#a0a0a0] font-light leading-relaxed mb-8 text-base">
              As a Creative Director, I bring a unique perspective to every
              project, blending cinematic techniques with artistic vision to
              create compelling visual experiences that resonate with audiences
              and elevate brands to new heights.
            </p>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <span className="text-3xl font-light text-[#c9a96e] block">
                  500+
                </span>
                <span className="text-[#6b6b6b] text-xs tracking-wider uppercase">
                  Projects
                </span>
              </div>
              <div className="w-[1px] h-12 bg-[#1f1f1f]" />
              <div className="text-center">
                <span className="text-3xl font-light text-[#c9a96e] block">
                  10+
                </span>
                <span className="text-[#6b6b6b] text-xs tracking-wider uppercase">
                  Years Exp.
                </span>
              </div>
              <div className="w-[1px] h-12 bg-[#1f1f1f]" />
              <div className="text-center">
                <span className="text-3xl font-light text-[#c9a96e] block">
                  300+
                </span>
                <span className="text-[#6b6b6b] text-xs tracking-wider uppercase">
                  Clients
                </span>
              </div>
            </div>
          </div>

          <div ref={imageRef} className="relative">
            <div className="aspect-[4/5] bg-[#161616] relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#c9a96e]/10 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full border border-[#c9a96e]/30 flex items-center justify-center mx-auto mb-6">
                    <span className="text-[#c9a96e] text-3xl font-light">
                      MF
                    </span>
                  </div>
                  <span className="text-[#6b6b6b] text-xs tracking-[0.2em] uppercase">
                    Muhammad Fahad
                  </span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-[#c9a96e]/20" />
            <div className="absolute -top-6 -left-6 w-20 h-20 border border-[#c9a96e]/20" />
          </div>
        </div>

        <div className="about-highlights grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="about-highlight p-6 border border-[#1f1f1f] hover:border-[#c9a96e]/30 transition-all duration-500 group"
            >
              <span className="text-[#c9a96e]/40 text-xs font-light tracking-wider block mb-3 group-hover:text-[#c9a96e] transition-colors duration-300">
                {item.icon}
              </span>
              <span className="text-[#f5f0eb] text-sm tracking-wider font-light">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
