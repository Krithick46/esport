"use client";
import { useState, useEffect } from "react";
import { Menu, X, Zap } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Tournaments", href: "#tournaments" },
  { label: "Teams", href: "#teams" },
  { label: "Schedule", href: "#schedule" },
  { label: "Stats", href: "#stats" },
  { label: "Sponsors", href: "#sponsors" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#050510]/95 backdrop-blur-xl border-b border-[#00f5ff]/20 shadow-[0_4px_30px_rgba(0,245,255,0.1)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00f5ff] to-[#b400ff] rounded-sm rotate-45 group-hover:rotate-0 transition-transform duration-300" />
              <Zap className="absolute inset-0 m-auto w-5 h-5 text-white z-10" />
            </div>
            <span className="text-xl font-black tracking-widest uppercase">
              <span className="neon-text-cyan">NEXUS</span>
              <span className="text-white"> ARENA</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-gray-400 hover:text-[#00f5ff] transition-colors duration-300 text-sm font-semibold tracking-widest uppercase group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#00f5ff] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="#cta" className="btn-primary text-xs py-3 px-6">
              Join Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-[#00f5ff] p-2"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#0a0a1a]/98 backdrop-blur-xl border-b border-[#00f5ff]/20">
          <div className="px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-400 hover:text-[#00f5ff] transition-colors text-sm font-semibold tracking-widest uppercase py-2 border-b border-[#00f5ff]/10"
              >
                {link.label}
              </a>
            ))}
            <a href="#cta" className="btn-primary text-center mt-2">
              Join Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
