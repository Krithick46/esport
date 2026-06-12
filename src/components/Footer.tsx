"use client";
import { Zap, Mail, Phone, MapPin, ArrowUp } from "lucide-react";

const footerLinks = {
  "Company": ["About Us", "Careers", "Press Kit", "Blog", "Contact"],
  "Compete": ["Tournaments", "Ladders", "Team Finder", "Scrimmages", "Rankings"],
  "Community": ["Forums", "Discord Server", "Fan Art", "Highlights", "Newsletter"],
  "Support": ["Help Center", "Rules", "Fair Play", "Report", "Terms of Service"],
};

const socials = [
  { label: "Twitter", color: "#1da1f2", path: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" },
  { label: "YouTube", color: "#ff0000", path: "M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58a2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" },
  { label: "Twitch", color: "#9146ff", path: "M21 2H3v16h5v4l4-4h5l4-4V2zm-10 9V7m5 4V7" },
  { label: "Instagram", color: "#e1306c", path: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01M7.5 1.5h9a6 6 0 016 6v9a6 6 0 01-6 6h-9a6 6 0 01-6-6v-9a6 6 0 016-6z" },
  { label: "Discord", color: "#5865f2", path: "M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03z" },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative bg-[#030308] border-t border-[#00f5ff]/10 overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-15" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#00f5ff]/5 blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Top section */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 py-16 border-b border-white/5">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-9 h-9">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00f5ff] to-[#b400ff] rounded-sm rotate-45" />
                <Zap className="absolute inset-0 m-auto w-4 h-4 text-white z-10" />
              </div>
              <span className="text-lg font-black tracking-widest uppercase">
                <span className="neon-text-cyan">NEXUS</span>
                <span className="text-white"> ARENA</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-xs">
              The world&apos;s premier competitive gaming organization. Where legends are forged, champions are crowned.
            </p>

            {/* Contact */}
            <div className="space-y-2 mb-6">
              {[
                { icon: Mail, text: "contact@nexusarena.gg" },
                { icon: Phone, text: "+1 (800) NEXUS-GG" },
                { icon: MapPin, text: "San Francisco, CA & Seoul, KR" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-gray-600 text-xs">
                  <Icon className="w-3.5 h-3.5 text-[#00f5ff]" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map(({ label, color, path }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="w-8 h-8 rounded-sm flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                  style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={path} />
                  </svg>
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white text-xs font-black tracking-[3px] uppercase mb-4">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-600 text-sm hover:text-[#00f5ff] transition-colors duration-200 flex items-center gap-1 group"
                    >
                      <span className="w-0 h-px bg-[#00f5ff] group-hover:w-3 transition-all duration-200" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="py-8 border-b border-white/5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-white font-black text-sm tracking-widest uppercase mb-1">
                Stay in the Loop
              </h4>
              <p className="text-gray-600 text-xs">Get tournament alerts, match recaps, and exclusive offers.</p>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 sm:w-64 bg-[#0a0a1e] border border-[#00f5ff]/20 text-white text-sm px-4 py-2.5 rounded-sm focus:outline-none focus:border-[#00f5ff]/50 placeholder:text-gray-700"
              />
              <button className="btn-primary text-xs py-2.5 px-5 whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-700 text-xs text-center sm:text-left">
            © 2025 NEXUS ARENA. All rights reserved. Built for the next generation of champions.
          </p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-gray-700 text-xs">
              <a href="#" className="hover:text-gray-400 transition-colors">Privacy</a>
              <a href="#" className="hover:text-gray-400 transition-colors">Terms</a>
              <a href="#" className="hover:text-gray-400 transition-colors">Cookies</a>
            </div>
            <button
              onClick={scrollTop}
              className="w-8 h-8 rounded-sm flex items-center justify-center border border-[#00f5ff]/20 text-[#00f5ff] hover:bg-[#00f5ff]/10 transition-all duration-200 hover:-translate-y-0.5"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
