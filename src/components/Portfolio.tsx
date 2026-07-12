"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const categories = ["All", "Weddings", "Commercial", "Brands", "Influencers", "Events"];

const portfolioItems = [
  {
    id: 1,
    title: "Royal Wedding Collection",
    category: "Weddings",
    aspect: "col-span-1 row-span-2",
    color: "from-[#2a1f15]/80 to-[#0a0a0a]/90",
  },
  {
    id: 2,
    title: "Luxe Brand Campaign",
    category: "Brands",
    aspect: "col-span-1 row-span-1",
    color: "from-[#1a1520]/80 to-[#0a0a0a]/90",
  },
  {
    id: 3,
    title: "Commercial Shoot",
    category: "Commercial",
    aspect: "col-span-1 row-span-1",
    color: "from-[#15201a]/80 to-[#0a0a0a]/90",
  },
  {
    id: 4,
    title: "Influencer Campaign",
    category: "Influencers",
    aspect: "col-span-1 row-span-2",
    color: "from-[#201a15]/80 to-[#0a0a0a]/90",
  },
  {
    id: 5,
    title: "Destination Wedding",
    category: "Weddings",
    aspect: "col-span-1 row-span-1",
    color: "from-[#151a20]/80 to-[#0a0a0a]/90",
  },
  {
    id: 6,
    title: "Product Showcase",
    category: "Commercial",
    aspect: "col-span-1 row-span-1",
    color: "from-[#1a2015]/80 to-[#0a0a0a]/90",
  },
  {
    id: 7,
    title: "Fashion Editorial",
    category: "Brands",
    aspect: "col-span-1 row-span-1",
    color: "from-[#20151a]/80 to-[#0a0a0a]/90",
  },
  {
    id: 8,
    title: "Corporate Event",
    category: "Events",
    aspect: "col-span-1 row-span-1",
    color: "from-[#152020]/80 to-[#0a0a0a]/90",
  },
  {
    id: 9,
    title: "Luxury Wedding Film",
    category: "Weddings",
    aspect: "col-span-1 row-span-2",
    color: "from-[#1a1520]/80 to-[#0a0a0a]/90",
  },
  {
    id: 10,
    title: "Social Media Campaign",
    category: "Influencers",
    aspect: "col-span-1 row-span-1",
    color: "from-[#201a1a]/80 to-[#0a0a0a]/90",
  },
  {
    id: 11,
    title: "Automotive Campaign",
    category: "Commercial",
    aspect: "col-span-1 row-span-1",
    color: "from-[#1a1515]/80 to-[#0a0a0a]/90",
  },
  {
    id: 12,
    title: "Gala Event Coverage",
    category: "Events",
    aspect: "col-span-1 row-span-1",
    color: "from-[#151520]/80 to-[#0a0a0a]/90",
  },
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".portfolio-header", {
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
      id="portfolio"
      ref={sectionRef}
      className="section-padding relative"
    >
      <div className="max-w-7xl mx-auto">
        <div className="portfolio-header text-center mb-12">
          <span className="text-[#c9a96e] text-xs tracking-[0.3em] uppercase font-light block mb-4">
            Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-[#f5f0eb] mb-6">
            Portfolio
          </h2>
          <div className="w-16 h-[1px] bg-[#c9a96e] mx-auto mb-8" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 text-xs tracking-[0.15em] uppercase transition-all duration-300 cursor-pointer border ${
                activeCategory === cat
                  ? "border-[#c9a96e] text-[#c9a96e] bg-[#c9a96e]/5"
                  : "border-[#1f1f1f] text-[#6b6b6b] hover:border-[#c9a96e]/30 hover:text-[#c9a96e]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-[250px]">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={`${item.aspect} relative overflow-hidden group cursor-pointer bg-[#161616]`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.color}`}
                />
                <div className="absolute inset-0 bg-[#c9a96e]/0 group-hover:bg-[#c9a96e]/5 transition-colors duration-500" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <span className="text-[#c9a96e] text-xs tracking-[0.15em] uppercase mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-[#f5f0eb] text-lg font-light">
                    {item.title}
                  </h3>
                </div>
                <div className="absolute top-4 right-4 w-8 h-8 border border-[#c9a96e]/0 group-hover:border-[#c9a96e]/40 flex items-center justify-center transition-all duration-500 opacity-0 group-hover:opacity-100">
                  <svg
                    className="w-3 h-3 text-[#c9a96e]"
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
                <div className="absolute inset-0 border border-[#1f1f1f] group-hover:border-[#c9a96e]/20 transition-colors duration-500" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
