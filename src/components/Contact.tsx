"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, service, message } = formData;
    const whatsappUrl = `https://wa.me/923108328757?text=${encodeURIComponent(
      `Hi Muhammad Fahad, I'm ${name}.\n\nService: ${service}\nEmail: ${email}\n\nMessage: ${message}`
    )}`;
    window.open(whatsappUrl, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-header", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".contact-form", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.from(".contact-info", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.4,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding relative"
    >
      <div className="max-w-6xl mx-auto">
        <div className="contact-header text-center mb-16">
          <span className="text-[#c9a96e] text-xs tracking-[0.3em] uppercase font-light block mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-[#f5f0eb] mb-6">
            Contact
          </h2>
          <div className="w-16 h-[1px] bg-[#c9a96e] mx-auto mb-6" />
          <p className="text-[#6b6b6b] max-w-2xl mx-auto font-light leading-relaxed">
            Ready to bring your vision to life? Let&apos;s create something
            extraordinary together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          <form
            onSubmit={handleSubmit}
            className="contact-form lg:col-span-3 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-[#6b6b6b] text-xs tracking-[0.15em] uppercase block mb-2">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-transparent border border-[#1f1f1f] px-4 py-3 text-[#f5f0eb] text-sm font-light focus:border-[#c9a96e] outline-none transition-colors duration-300 placeholder:text-[#333]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-[#6b6b6b] text-xs tracking-[0.15em] uppercase block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-transparent border border-[#1f1f1f] px-4 py-3 text-[#f5f0eb] text-sm font-light focus:border-[#c9a96e] outline-none transition-colors duration-300 placeholder:text-[#333]"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label className="text-[#6b6b6b] text-xs tracking-[0.15em] uppercase block mb-2">
                Service
              </label>
              <select
                value={formData.service}
                onChange={(e) =>
                  setFormData({ ...formData, service: e.target.value })
                }
                className="w-full bg-[#0a0a0a] border border-[#1f1f1f] px-4 py-3 text-[#f5f0eb] text-sm font-light focus:border-[#c9a96e] outline-none transition-colors duration-300 appearance-none cursor-pointer"
              >
                <option value="" className="bg-[#0a0a0a]">
                  Select a service
                </option>
                <option value="wedding" className="bg-[#0a0a0a]">
                  Wedding Photography
                </option>
                <option value="wedding-film" className="bg-[#0a0a0a]">
                  Wedding Films
                </option>
                <option value="commercial" className="bg-[#0a0a0a]">
                  Commercial Advertising
                </option>
                <option value="product" className="bg-[#0a0a0a]">
                  Product Photography
                </option>
                <option value="brand" className="bg-[#0a0a0a]">
                  Brand Campaigns
                </option>
                <option value="influencer" className="bg-[#0a0a0a]">
                  Influencer Shoots
                </option>
                <option value="social" className="bg-[#0a0a0a]">
                  Social Media Content
                </option>
                <option value="event" className="bg-[#0a0a0a]">
                  Event Coverage
                </option>
              </select>
            </div>

            <div>
              <label className="text-[#6b6b6b] text-xs tracking-[0.15em] uppercase block mb-2">
                Message
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full bg-transparent border border-[#1f1f1f] px-4 py-3 text-[#f5f0eb] text-sm font-light focus:border-[#c9a96e] outline-none transition-colors duration-300 resize-none placeholder:text-[#333]"
                placeholder="Tell me about your project..."
              />
            </div>

            <button
              type="submit"
              className="px-8 py-4 bg-[#c9a96e] text-[#0a0a0a] text-sm tracking-[0.15em] uppercase font-medium hover:bg-[#dfc090] transition-all duration-300 cursor-pointer w-full sm:w-auto"
            >
              {submitted ? "Message Sent!" : "Send Message"}
            </button>
          </form>

          <div className="contact-info lg:col-span-2 space-y-8">
            <div className="p-6 border border-[#1f1f1f]">
              <span className="text-[#c9a96e] text-xs tracking-[0.2em] uppercase block mb-3">
                WhatsApp
              </span>
              <a
                href="https://wa.me/923108328757"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f5f0eb] text-sm font-light hover:text-[#c9a96e] transition-colors duration-300"
              >
                +92 310 832 8757
              </a>
            </div>

            <div className="p-6 border border-[#1f1f1f]">
              <span className="text-[#c9a96e] text-xs tracking-[0.2em] uppercase block mb-3">
                Email
              </span>
              <a
                href="mailto:itz.muhammad.fahad@gmail.com"
                className="text-[#f5f0eb] text-sm font-light hover:text-[#c9a96e] transition-colors duration-300 break-all"
              >
                itz.muhammad.fahad@gmail.com
              </a>
            </div>

            <div className="p-6 border border-[#1f1f1f]">
              <span className="text-[#c9a96e] text-xs tracking-[0.2em] uppercase block mb-4">
                Social
              </span>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-[#1f1f1f] flex items-center justify-center text-[#6b6b6b] hover:text-[#c9a96e] hover:border-[#c9a96e]/40 transition-all duration-300"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-[#1f1f1f] flex items-center justify-center text-[#6b6b6b] hover:text-[#c9a96e] hover:border-[#c9a96e]/40 transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="p-6 border border-[#1f1f1f]">
              <span className="text-[#c9a96e] text-xs tracking-[0.2em] uppercase block mb-3">
                Location
              </span>
              <span className="text-[#f5f0eb] text-sm font-light">
                Pakistan
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
