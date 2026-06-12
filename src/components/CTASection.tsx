"use client";
import { ArrowRight, CheckCircle, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const benefits = [
  "Access to exclusive tournaments & events",
  "Professional coaching from top-ranked players",
  "Earn prize money from day one",
  "Join a global community of elite gamers",
  "Team placement & career opportunities",
  "Exclusive gear discounts from partners",
];

const tiers = [
  {
    name: "CHALLENGER",
    price: "Free",
    color: "#6b7280",
    borderColor: "rgba(107,114,128,0.3)",
    features: ["Basic tournament access", "Community forums", "Match tracking", "Leaderboard participation"],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "ELITE",
    price: "$19",
    period: "/mo",
    color: "#00f5ff",
    borderColor: "rgba(0,245,255,0.4)",
    features: ["All tournaments access", "Coaching sessions (2/mo)", "Priority team placement", "Stats dashboard", "Partner discounts", "Discord Elite channel"],
    cta: "Go Elite",
    popular: true,
  },
  {
    name: "LEGEND",
    price: "$49",
    period: "/mo",
    color: "#b400ff",
    borderColor: "rgba(180,0,255,0.4)",
    features: ["Unlimited tournaments", "Unlimited coaching", "Dedicated team manager", "Advanced analytics", "VIP event access", "Revenue sharing program"],
    cta: "Become Legend",
    popular: false,
  },
];

export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="cta" ref={sectionRef} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#050510]" />
      <div className="absolute inset-0 grid-overlay opacity-30" />

      {/* Dramatic glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#b400ff]/15 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#b400ff]/30 to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00f5ff]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Top banner */}
        <div
          className={`text-center mb-20 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00ff88]/30 bg-[#00ff88]/5 mb-6">
            <Zap className="w-4 h-4 text-[#00ff88]" />
            <span className="text-[#00ff88] text-xs font-bold tracking-widest uppercase">Limited Spots Available</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-white">JOIN THE</span>
            <br />
            <span className="gradient-text">ELITE RANKS</span>
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-8">
            Your journey to the top starts here. Choose your tier and enter the arena where champions are made.
          </p>

          {/* Benefits */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 max-w-3xl mx-auto mb-12 text-left">
            {benefits.map((b) => (
              <div key={b} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#00ff88] flex-shrink-0" />
                <span className="text-gray-400 text-sm">{b}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Tiers */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {tiers.map((tier, i) => (
            <div
              key={tier.name}
              className={`relative rounded-sm overflow-hidden transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              } ${tier.popular ? "md:-translate-y-4" : ""}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {tier.popular && (
                <div
                  className="absolute top-0 left-0 right-0 text-center py-2 text-xs font-black tracking-widest z-10"
                  style={{ background: tier.color, color: "#000" }}
                >
                  MOST POPULAR
                </div>
              )}

              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${tier.color}12 0%, #0a0a1e 60%)`,
                  border: `1px solid ${tier.borderColor}`,
                }}
              />

              <div className={`relative p-6 ${tier.popular ? "pt-12" : ""}`}>
                {/* Tier name */}
                <div
                  className="text-xs font-black tracking-[4px] uppercase mb-3"
                  style={{ color: tier.color }}
                >
                  {tier.name}
                </div>

                {/* Price */}
                <div className="flex items-end gap-1 mb-6">
                  <span className="text-5xl font-black text-white">{tier.price}</span>
                  {tier.period && (
                    <span className="text-gray-500 text-lg mb-1">{tier.period}</span>
                  )}
                </div>

                {/* Divider */}
                <div
                  className="h-px mb-6"
                  style={{ background: `linear-gradient(90deg, ${tier.color}40, transparent)` }}
                />

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: tier.color }} />
                      <span className="text-gray-400 text-sm">{f}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className="w-full py-3 rounded-sm font-black tracking-widest uppercase text-sm transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
                  style={
                    tier.popular
                      ? {
                          background: `linear-gradient(135deg, ${tier.color}, #b400ff)`,
                          color: "white",
                          boxShadow: `0 0 20px ${tier.color}40`,
                        }
                      : {
                          color: tier.color,
                          border: `1px solid ${tier.color}50`,
                          background: `${tier.color}08`,
                        }
                  }
                >
                  {tier.cta}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Final urgency bar */}
        <div className="relative rounded-sm overflow-hidden p-6 text-center">
          <div className="absolute inset-0 bg-[#0a0a1e] border border-[#00f5ff]/10" />
          <div className="relative">
            <p className="text-gray-400 text-sm">
              🔥 <strong className="text-white">2,847 players</strong> joined this month.{" "}
              <strong className="neon-text-cyan">Season 2025</strong> registration closes{" "}
              <strong className="text-white">Jun 30, 2025</strong>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
