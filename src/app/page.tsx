"use client";

import dynamic from "next/dynamic";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Stats from "@/components/Stats";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Scene3D = dynamic(() => import("@/components/Scene3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-8 h-8 border border-[#c9a96e]/30 border-t-[#c9a96e] rounded-full animate-spin" />
    </div>
  ),
});

export default function Home() {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <Navbar />

      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="w-full h-full">
          <Scene3D />
        </div>
      </div>

      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Stats />
        <Portfolio />
        <Process />
        <Testimonials />
        <Contact />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </SmoothScroll>
  );
}
