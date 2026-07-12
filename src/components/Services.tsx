"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Wedding Photography",
    description:
      "Capturing the magic and emotion of your special day with timeless, artistic imagery.",
    icon: "01",
  },
  {
    title: "Wedding Films",
    description:
      "Cinematic wedding films that tell your love story with elegance and artistry.",
    icon: "02",
  },
  {
    title: "Commercial Advertising",
    description:
      "High-impact visual campaigns that elevate brands and drive engagement.",
    icon: "03",
  },
  {
    title: "Product Photography",
    description:
      "Premium product imagery that showcases quality and drives conversions.",
    icon: "04",
  },
  {
    title: "Brand Campaigns",
    description:
      "Strategic visual storytelling that builds brand identity and market presence.",
    icon: "05",
  },
  {
    title: "Influencer Shoots",
    description:
      "Professional content creation that amplifies your personal brand and reach.",
    icon: "06",
  },
  {
    title: "Social Media Content",
    description:
      "Scroll-stopping visual content optimized for maximum social media impact.",
    icon: "07",
  },
  {
    title: "Event Coverage",
    description:
      "Comprehensive event documentation with cinematic quality and storytelling.",
    icon: "08",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 80%",
          end: "bottom 40%",
          scrub: 1,
        },
        y: 60,
        opacity: 0,
        stagger: 0.1,
      });

      gsap.from(".services-header", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-padding relative"
    >
      <div className="max-w-7xl mx-auto">
        <div className="services-header text-center mb-16">
          <span className="text-[#c9a96e] text-xs tracking-[0.3em] uppercase font-light block mb-4">
            What I Do
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-[#f5f0eb] mb-6">
            Services
          </h2>
          <div className="w-16 h-[1px] bg-[#c9a96e] mx-auto mb-6" />
          <p className="text-[#6b6b6b] max-w-2xl mx-auto font-light leading-relaxed">
            Premium photography and videography services crafted with artistic
            precision and professional excellence.
          </p>
        </div>

        <div className="services-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-[#1f1f1f]">
          {services.map((service) => (
            <div
              key={service.title}
              className="service-card bg-[#0a0a0a] p-8 group cursor-pointer relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#c9a96e]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <span className="text-[#c9a96e]/30 text-xs font-light tracking-[0.2em] block mb-6 group-hover:text-[#c9a96e] transition-colors duration-500">
                  {service.icon}
                </span>
                <h3 className="text-[#f5f0eb] text-lg font-light mb-3 group-hover:text-[#c9a96e] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-[#6b6b6b] text-sm font-light leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-[#c9a96e]/0 group-hover:text-[#c9a96e] transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <span className="text-xs tracking-[0.15em] uppercase">
                    Learn More
                  </span>
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
