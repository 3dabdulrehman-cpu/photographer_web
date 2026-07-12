"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "Understanding your vision, goals, and creative requirements through an in-depth discussion.",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "Strategic project planning including mood boards, shot lists, location scouting, and timeline creation.",
  },
  {
    number: "03",
    title: "Production",
    description:
      "Professional shooting with premium equipment, expert lighting, and cinematic techniques.",
  },
  {
    number: "04",
    title: "Editing",
    description:
      "Meticulous post-production including color grading, retouching, and cinematic editing.",
  },
  {
    number: "05",
    title: "Delivery",
    description:
      "Final delivery of your premium content in all required formats and resolutions.",
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".process-header", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".process-step", {
        scrollTrigger: {
          trigger: ".process-timeline",
          start: "top 75%",
          end: "bottom 50%",
          scrub: 1,
        },
        x: -40,
        opacity: 0,
        stagger: 0.2,
      });

      gsap.from(".timeline-line-fill", {
        scrollTrigger: {
          trigger: ".process-timeline",
          start: "top 75%",
          end: "bottom 50%",
          scrub: 1,
        },
        scaleY: 0,
        transformOrigin: "top",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="section-padding relative"
    >
      <div className="max-w-5xl mx-auto">
        <div className="process-header text-center mb-20">
          <span className="text-[#c9a96e] text-xs tracking-[0.3em] uppercase font-light block mb-4">
            How I Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-[#f5f0eb] mb-6">
            Process
          </h2>
          <div className="w-16 h-[1px] bg-[#c9a96e] mx-auto" />
        </div>

        <div className="process-timeline relative">
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-[1px] bg-[#1f1f1f] md:-translate-x-[0.5px]">
            <div className="timeline-line-fill absolute inset-0 bg-gradient-to-b from-[#c9a96e] to-[#c9a96e]/30" />
          </div>

          <div className="space-y-12 md:space-y-0">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className={`process-step relative flex items-start gap-8 md:gap-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } md:items-center md:py-12`}
              >
                <div
                  className={`flex-1 ${
                    i % 2 === 0 ? "md:text-right md:pr-16" : "md:text-left md:pl-16"
                  } pl-12 md:pl-0`}
                >
                  <span className="text-[#c9a96e]/40 text-xs tracking-[0.2em] font-light block mb-2">
                    STEP {step.number}
                  </span>
                  <h3 className="text-[#f5f0eb] text-xl font-light mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[#6b6b6b] text-sm font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-[38px] h-[38px] rounded-full border border-[#1f1f1f] bg-[#0a0a0a] flex items-center justify-center z-10">
                  <div className="w-2 h-2 rounded-full bg-[#c9a96e]" />
                </div>

                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
