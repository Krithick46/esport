"use client";
import { useEffect, useRef, useState } from "react";
import { Award, Globe, Trophy, Users, Zap, TrendingUp } from "lucide-react";

const bigStats = [
  { icon: Trophy, value: 2400, suffix: "+", label: "Tournaments Hosted", color: "#00f5ff" },
  { icon: Users, value: 18000, suffix: "+", label: "Active Players", color: "#b400ff" },
  { icon: Globe, value: 120, suffix: "+", label: "Countries Represented", color: "#00ff88" },
  { icon: Award, value: 4.2, suffix: "M", prefix: "$", label: "Total Prize Pool", color: "#f4a02f" },
];

const achievements = [
  {
    title: "Best Esports Platform",
    org: "Global Gaming Awards 2024",
    year: "2024",
    color: "#f4a02f",
    icon: "🏆",
  },
  {
    title: "Fastest Growing Community",
    org: "Esports Business Magazine",
    year: "2024",
    color: "#00f5ff",
    icon: "🚀",
  },
  {
    title: "Top 10 Gaming Organizations",
    org: "Forbes Gaming 100",
    year: "2023",
    color: "#b400ff",
    icon: "💎",
  },
  {
    title: "Best Tournament Experience",
    org: "Player Choice Awards",
    year: "2023",
    color: "#00ff88",
    icon: "⭐",
  },
];

const gameStats = [
  { game: "Valorant", players: 6800, matches: 48200, color: "#ff4655" },
  { game: "CS2", players: 5200, matches: 41300, color: "#f4a02f" },
  { game: "League of Legends", players: 4100, matches: 36700, color: "#c89b3c" },
  { game: "Dota 2", players: 1900, matches: 22100, color: "#c23c2a" },
];

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatCounter({ stat, animating }: { stat: (typeof bigStats)[0]; animating: boolean }) {
  const Icon = stat.icon;
  const raw = useCountUp(stat.value, 2000, animating);
  const display =
    stat.value < 100
      ? raw.toFixed(1)
      : Math.floor(raw).toLocaleString();

  return (
    <div className="group relative rounded-sm overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1">
      <div className="absolute inset-0 bg-[#0a0a1e]" />
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 100%, ${stat.color}10 0%, transparent 70%)` }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 transition-all duration-300"
        style={{ background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)` }}
      />
      <div className="absolute inset-0 border border-white/5 group-hover:border-white/10 transition-colors" />

      <div className="relative flex flex-col items-center text-center gap-4">
        <div
          className="w-14 h-14 rounded-sm flex items-center justify-center"
          style={{ background: `${stat.color}15`, border: `1px solid ${stat.color}30` }}
        >
          <Icon className="w-7 h-7" style={{ color: stat.color }} />
        </div>
        <div>
          <div className="text-4xl font-black" style={{ color: stat.color }}>
            {stat.prefix || ""}{display}{stat.suffix}
          </div>
          <div className="text-gray-500 text-sm uppercase tracking-widest mt-1">{stat.label}</div>
        </div>
      </div>
    </div>
  );
}

function GameBar({ game, players, matches, color, maxPlayers }: { game: string; players: number; matches: number; color: string; maxPlayers: number }) {
  const pct = (players / maxPlayers) * 100;
  return (
    <div className="flex items-center gap-4">
      <div className="w-36 flex-shrink-0">
        <div className="text-white text-sm font-bold">{game}</div>
        <div className="text-gray-600 text-xs">{players.toLocaleString()} players</div>
      </div>
      <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            boxShadow: `0 0 8px ${color}60`,
          }}
        />
      </div>
      <div className="w-20 flex-shrink-0 text-right text-gray-500 text-xs">
        {matches.toLocaleString()} matches
      </div>
    </div>
  );
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimating(true); },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const maxPlayers = Math.max(...gameStats.map((g) => g.players));

  return (
    <section id="stats" ref={sectionRef} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#050510]" />
      <div className="absolute inset-0 grid-overlay opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00ff88]/30 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00f5ff]/3 blur-[180px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#00ff88]" />
            <TrendingUp className="w-5 h-5 text-[#00ff88]" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#00ff88]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="text-white">STATS &</span>{" "}
            <span className="gradient-text-green">ACHIEVEMENTS</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Numbers that define our dominance. Every stat tells a story of excellence.
          </p>
        </div>

        {/* Big Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {bigStats.map((stat) => (
            <StatCounter key={stat.label} stat={stat} animating={animating} />
          ))}
        </div>

        {/* Two column: game breakdown + achievements */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Game Breakdown */}
          <div className="rounded-sm overflow-hidden">
            <div className="bg-[#0a0a1e] border border-white/5 p-6">
              <div className="flex items-center gap-2 mb-6">
                <Zap className="w-5 h-5 text-[#00f5ff]" />
                <h3 className="text-white font-black text-lg">Games Breakdown</h3>
              </div>
              <div className="space-y-5">
                {gameStats.map((g) => (
                  <GameBar key={g.game} {...g} maxPlayers={maxPlayers} />
                ))}
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="space-y-3">
            {achievements.map((a, i) => (
              <div
                key={i}
                className="group relative rounded-sm overflow-hidden flex items-center gap-4 p-4 cursor-default"
              >
                <div className="absolute inset-0 bg-[#0a0a1e]" />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: `radial-gradient(circle at 0% 50%, ${a.color}08, transparent 60%)` }}
                />
                <div
                  className="absolute left-0 top-0 bottom-0 w-0.5"
                  style={{ background: a.color }}
                />
                <div className="absolute inset-0 border border-white/5 group-hover:border-white/10 transition-colors" />
                <div
                  className="relative text-3xl flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-sm"
                  style={{ background: `${a.color}15` }}
                >
                  {a.icon}
                </div>
                <div className="relative flex-1 min-w-0">
                  <div className="text-white font-bold text-sm">{a.title}</div>
                  <div className="text-gray-500 text-xs">{a.org}</div>
                </div>
                <div
                  className="relative flex-shrink-0 text-xs font-black px-2 py-1 rounded-sm"
                  style={{ color: a.color, background: `${a.color}15` }}
                >
                  {a.year}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
