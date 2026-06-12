"use client";
import { Handshake } from "lucide-react";

const sponsors = {
  platinum: [
    { name: "HYPERX", tagline: "Gaming Peripherals", color: "#00f5ff", letter: "HX" },
    { name: "NVIDIA", tagline: "GPU Technology", color: "#76b900", letter: "NV" },
    { name: "CORSAIR", tagline: "PC Components", color: "#f4a02f", letter: "CS" },
  ],
  gold: [
    { name: "LOGITECH G", tagline: "Gaming Gear", color: "#00f5ff", letter: "LG" },
    { name: "STEELSERIES", tagline: "Pro Gaming", color: "#ff6b35", letter: "SS" },
    { name: "ASUS ROG", tagline: "Republic of Gamers", color: "#e7251a", letter: "RG" },
    { name: "ALIENWARE", tagline: "Gaming PCs", color: "#00f5ff", letter: "AW" },
  ],
  silver: [
    { name: "REDBULL", tagline: "Energy Partner", color: "#ff0000", letter: "RB" },
    { name: "TWITCH", tagline: "Streaming Platform", color: "#9146ff", letter: "TW" },
    { name: "DISCORD", tagline: "Community", color: "#5865f2", letter: "DC" },
    { name: "INTEL", tagline: "Processor Partner", color: "#0071c5", letter: "IN" },
    { name: "RAZER", tagline: "Gaming Lifestyle", color: "#00ff00", letter: "RZ" },
    { name: "NETGEAR", tagline: "Network Solutions", color: "#00adef", letter: "NG" },
  ],
};

function SponsorCard({
  sponsor,
  tier,
}: {
  sponsor: { name: string; tagline: string; color: string; letter: string };
  tier: string;
}) {
  const sizes = {
    platinum: "h-32",
    gold: "h-24",
    silver: "h-20",
  }[tier] ?? "h-24";

  return (
    <div
      className={`group relative rounded-sm overflow-hidden flex items-center justify-center gap-3 cursor-pointer transition-all duration-300 hover:-translate-y-1 ${sizes} px-6`}
    >
      <div className="absolute inset-0 bg-[#0a0a1e] group-hover:bg-[#0f0f28] transition-colors" />
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 50%, ${sponsor.color}08, transparent 70%)` }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, transparent, ${sponsor.color}, transparent)` }}
      />
      <div className="absolute inset-0 border border-white/5 group-hover:border-white/15 transition-colors" />

      {/* Logo placeholder */}
      <div
        className="relative flex-shrink-0 rounded-sm flex items-center justify-center font-black"
        style={{
          width: tier === "platinum" ? 52 : tier === "gold" ? 44 : 36,
          height: tier === "platinum" ? 52 : tier === "gold" ? 44 : 36,
          background: `${sponsor.color}18`,
          border: `1px solid ${sponsor.color}40`,
          color: sponsor.color,
          fontSize: tier === "platinum" ? 16 : tier === "gold" ? 13 : 11,
          letterSpacing: 1,
        }}
      >
        {sponsor.letter}
      </div>

      <div className="relative">
        <div
          className="font-black tracking-widest uppercase"
          style={{
            fontSize: tier === "platinum" ? 18 : tier === "gold" ? 14 : 12,
            color: "white",
          }}
        >
          {sponsor.name}
        </div>
        {tier !== "silver" && (
          <div className="text-gray-600 text-xs uppercase tracking-widest">{sponsor.tagline}</div>
        )}
      </div>
    </div>
  );
}

function TierLabel({ label, color }: { label: string; color: string }) {
  return (
    <div className="flex items-center gap-4 mb-5">
      <div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${color}40, transparent)` }} />
      <div
        className="text-xs font-black tracking-[4px] uppercase px-4 py-1.5 rounded-sm"
        style={{ color, border: `1px solid ${color}30`, background: `${color}10` }}
      >
        {label}
      </div>
      <div className="h-px flex-1" style={{ background: `linear-gradient(to left, ${color}40, transparent)` }} />
    </div>
  );
}

export default function SponsorsSection() {
  return (
    <section id="sponsors" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#070712]" />
      <div className="absolute inset-0 grid-overlay opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f4a02f]/30 to-transparent" />
      <div className="absolute bottom-1/2 left-0 w-64 h-64 bg-[#f4a02f]/4 blur-[100px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#f4a02f]" />
            <Handshake className="w-5 h-5 text-[#f4a02f]" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#f4a02f]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="text-white">OUR</span>{" "}
            <span style={{ color: "#f4a02f", textShadow: "0 0 30px #f4a02f60" }}>PARTNERS</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Backed by the world&apos;s leading gaming and technology brands powering the future of esports.
          </p>
        </div>

        {/* Platinum */}
        <TierLabel label="Platinum Partners" color="#00f5ff" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {sponsors.platinum.map((s) => (
            <SponsorCard key={s.name} sponsor={s} tier="platinum" />
          ))}
        </div>

        {/* Gold */}
        <TierLabel label="Gold Partners" color="#f4a02f" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
          {sponsors.gold.map((s) => (
            <SponsorCard key={s.name} sponsor={s} tier="gold" />
          ))}
        </div>

        {/* Silver */}
        <TierLabel label="Silver Partners" color="#9ca3af" />
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-16">
          {sponsors.silver.map((s) => (
            <SponsorCard key={s.name} sponsor={s} tier="silver" />
          ))}
        </div>

        {/* Become a sponsor CTA */}
        <div className="relative rounded-sm overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#00f5ff]/10 via-[#b400ff]/5 to-[#00ff88]/10" />
          <div className="absolute inset-0 border border-[#00f5ff]/15" />
          <div className="relative p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-black text-white mb-2">Become a Partner</h3>
              <p className="text-gray-400 max-w-lg">
                Reach millions of engaged gamers and esports enthusiasts. Join our growing family of industry-leading sponsors.
              </p>
            </div>
            <a href="#cta" className="btn-primary whitespace-nowrap">
              Partner With Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
