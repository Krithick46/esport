"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Play, Trophy, Users, Zap } from "lucide-react";

const particles = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  speed: Math.random() * 3 + 1,
  opacity: Math.random() * 0.6 + 0.2,
  color: i % 3 === 0 ? "#00f5ff" : i % 3 === 1 ? "#b400ff" : "#00ff88",
}));

const stats = [
  { icon: Trophy, value: "2,400+", label: "Tournaments", color: "#00f5ff" },
  { icon: Users, value: "18,000+", label: "Players", color: "#b400ff" },
  { icon: Zap, value: "$4.2M", label: "Prize Pool", color: "#00ff88" },
];

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const pts = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      color: Math.random() > 0.5 ? "#00f5ff" : "#b400ff",
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = p.color + "88";
        ctx.fill();

        pts.forEach((q) => {
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = p.color + Math.floor((1 - dist / 120) * 40).toString(16).padStart(2, "0");
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animFrame = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated canvas background */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay z-0 opacity-50" />

      {/* Radial gradient vignette */}
      <div className="absolute inset-0 bg-radial-[at_50%_40%] from-[#0f0f2a]/0 via-[#050510]/70 to-[#050510] z-0" />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#b400ff]/10 rounded-full blur-[120px] z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00f5ff]/10 rounded-full blur-[120px] z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className={`transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#00f5ff]" />
              <span className="text-[#00f5ff] text-xs font-bold tracking-[4px] uppercase flicker">
                Season 2025 — Live Now
              </span>
              <div className="w-2 h-2 rounded-full bg-[#00ff88] pulse-neon" />
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-none mb-6">
              <span className="block text-white">WHERE</span>
              <span className="block gradient-text">LEGENDS</span>
              <span className="block text-white">ARE FORGED</span>
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-lg">
              Join the most elite esports organization. Compete in global tournaments,
              train with champions, and claim your place at the top of the leaderboard.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <a href="#cta" className="btn-primary">
                Enter The Arena
              </a>
              <button className="btn-outline flex items-center gap-2">
                <Play className="w-4 h-4" />
                Watch Highlights
              </button>
            </div>

            {/* Mini stats */}
            <div className="flex flex-wrap gap-8">
              {stats.map(({ icon: Icon, value, label, color }) => (
                <div key={label} className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-sm flex items-center justify-center"
                    style={{ background: `${color}22`, border: `1px solid ${color}44` }}
                  >
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <div>
                    <div className="font-black text-xl" style={{ color }}>{value}</div>
                    <div className="text-gray-500 text-xs uppercase tracking-widest">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Abstract Gaming Visual */}
          <div className={`relative flex items-center justify-center transition-all duration-1000 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <HeroVisual />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#tournaments"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-[#00f5ff] transition-colors z-10"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </a>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative w-full max-w-lg aspect-square float-anim">
      {/* Outer spinning ring */}
      <div className="absolute inset-0 rounded-full border border-[#00f5ff]/20 spin-slow" />
      <div className="absolute inset-4 rounded-full border border-[#b400ff]/20 counter-spin" />
      <div className="absolute inset-8 rounded-full border border-[#00f5ff]/10 spin-slow" style={{ animationDuration: "30s" }} />

      {/* Hexagon grid background */}
      <div className="absolute inset-16 flex items-center justify-center">
        <svg viewBox="0 0 300 300" className="w-full h-full opacity-20">
          {Array.from({ length: 7 }, (_, row) =>
            Array.from({ length: 7 }, (_, col) => {
              const x = col * 44 + (row % 2) * 22 + 2;
              const y = row * 38 + 2;
              return (
                <polygon
                  key={`${row}-${col}`}
                  points={`${x + 18},${y} ${x + 36},${y + 9} ${x + 36},${y + 27} ${x + 18},${y + 36} ${x},${y + 27} ${x},${y + 9}`}
                  fill="none"
                  stroke="#00f5ff"
                  strokeWidth="0.5"
                />
              );
            })
          )}
        </svg>
      </div>

      {/* Center shield/logo */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <svg width="160" height="180" viewBox="0 0 160 180" className="drop-shadow-[0_0_30px_rgba(0,245,255,0.8)]">
            <defs>
              <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00f5ff" />
                <stop offset="100%" stopColor="#b400ff" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            {/* Shield shape */}
            <path
              d="M80 10 L150 40 L150 100 C150 140 80 170 80 170 C80 170 10 140 10 100 L10 40 Z"
              fill="none"
              stroke="url(#shieldGrad)"
              strokeWidth="2"
              filter="url(#glow)"
            />
            <path
              d="M80 10 L150 40 L150 100 C150 140 80 170 80 170 C80 170 10 140 10 100 L10 40 Z"
              fill="rgba(0,245,255,0.05)"
            />
            {/* Lightning bolt */}
            <path
              d="M90 50 L65 95 L80 95 L70 135 L100 80 L85 80 Z"
              fill="url(#shieldGrad)"
              filter="url(#glow)"
            />
          </svg>

          {/* Orbiting dots */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                background: i % 2 === 0 ? "#00f5ff" : "#b400ff",
                boxShadow: `0 0 10px ${i % 2 === 0 ? "#00f5ff" : "#b400ff"}`,
                top: `calc(50% + ${Math.sin((angle * Math.PI) / 180) * 90}px - 6px)`,
                left: `calc(50% + ${Math.cos((angle * Math.PI) / 180) * 90}px - 6px)`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Corner badges */}
      {[
        { label: "RANK #1", color: "#00ff88", pos: "top-8 right-8" },
        { label: "PRO", color: "#00f5ff", pos: "bottom-16 left-4" },
        { label: "ELITE", color: "#b400ff", pos: "top-24 left-2" },
      ].map(({ label, color, pos }) => (
        <div
          key={label}
          className={`absolute ${pos} px-3 py-1 text-xs font-black tracking-widest rounded-sm`}
          style={{
            color,
            border: `1px solid ${color}`,
            background: `${color}11`,
            boxShadow: `0 0 10px ${color}44`,
          }}
        >
          {label}
        </div>
      ))}
    </div>
  );
}
