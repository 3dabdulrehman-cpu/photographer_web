"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: "#hero", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#portfolio", label: "Portfolio" },
    { href: "#process", label: "Process" },
    { href: "#contact", label: "Contact" },
  ];

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-[#1f1f1f] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full border border-[#c9a96e]/40 flex items-center justify-center">
                <span className="text-[#c9a96e] text-sm font-semibold tracking-wider">
                  MF
                </span>
              </div>
              <span className="text-[#f5f0eb] text-sm font-light tracking-[0.2em] uppercase">
                Muhammad Fahad
              </span>
            </div>
            <p className="text-[#6b6b6b] text-sm font-light leading-relaxed max-w-xs">
              Capturing stories through cinematic photography and film. Premium
              visual storytelling for brands, weddings, and creative campaigns.
            </p>
          </div>

          <div>
            <span className="text-[#c9a96e] text-xs tracking-[0.2em] uppercase block mb-4">
              Navigation
            </span>
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-[#6b6b6b] text-sm font-light hover:text-[#c9a96e] transition-colors duration-300 text-left cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[#c9a96e] text-xs tracking-[0.2em] uppercase block mb-4">
              Connect
            </span>
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/923108328757"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6b6b6b] text-sm font-light hover:text-[#c9a96e] transition-colors duration-300"
              >
                WhatsApp
              </a>
              <a
                href="mailto:itz.muhammad.fahad@gmail.com"
                className="text-[#6b6b6b] text-sm font-light hover:text-[#c9a96e] transition-colors duration-300"
              >
                Email
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6b6b6b] text-sm font-light hover:text-[#c9a96e] transition-colors duration-300"
              >
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6b6b6b] text-sm font-light hover:text-[#c9a96e] transition-colors duration-300"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1f1f1f] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-[#333] text-xs font-light tracking-wider">
            &copy; {currentYear} Muhammad Fahad Photography & Films. All rights
            reserved.
          </span>
          <span className="text-[#333] text-xs font-light tracking-wider">
            Crafted with passion
          </span>
        </div>
      </div>
    </footer>
  );
}
