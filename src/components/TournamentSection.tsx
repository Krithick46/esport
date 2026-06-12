"use client";
import { Calendar, Clock, Globe, Trophy, Users, Zap } from "lucide-react";

const tournaments = [
  {
    id: 1,
    game: "VALORANT",
    name: "World Championship 2025",
    prize: "$500,000",
    teams: 16,
    date: "Jul 15–30",
    status: "LIVE",
    statusColor: "#00ff88",
    gameColor: "#ff4655",
    region: "Global",
    image: "VAL",
    description: "The ultimate showdown between the world's best VALORANT squads.",
  },
  {
    id: 2,
    game: "CS2",
    name: "NEXUS Major Spring",
    prize: "$250,000",
    teams: 24,
    date: "Aug 5–20",
    status: "UPCOMING",
    statusColor: "#00f5ff",
    gameColor: "#f4a02f",
    region: "EU / NA",
    image: "CS2",
    description: "The most prestigious CS2 tournament returns with double the prize pool.",
  },
  {
    id: 3,
    game: "LEAGUE OF LEGENDS",
    name: "LoL Invitational 2025",
    prize: "$750,000",
    teams: 8,
    date: "Sep 1–15",
    status: "REGISTRATION",
    statusColor: "#b400ff",
    gameColor: "#c89b3c",
    region: "Global",
    image: "LOL",
    description: "Eight elite teams battle for the ultimate LoL trophy of the season.",
  },
  {
    id: 4,
    game: "DOTA 2",
    name: "The Nexus International",
    prize: "$1,200,000",
    teams: 18,
    date: "Oct 10–28",
    status: "UPCOMING",
    statusColor: "#00f5ff",
    gameColor: "#c23c2a",
    region: "Global",
    image: "D2",
    description: "Dota 2's grandest stage with the largest prize pool in esports history.",
  },
];

const gameIcons: Record<string, React.ReactNode> = {
  VAL: (
    <svg viewBox="0 0 60 60" className="w-full h-full">
      <polygon points="30,5 55,30 30,55 5,30" fill="none" stroke="#ff4655" strokeWidth="2" />
      <polygon points="30,15 45,30 30,45 15,30" fill="#ff4655" opacity="0.3" />
      <line x1="30" y1="5" x2="30" y2="55" stroke="#ff4655" strokeWidth="1" opacity="0.5" />
      <line x1="5" y1="30" x2="55" y2="30" stroke="#ff4655" strokeWidth="1" opacity="0.5" />
    </svg>
  ),
  CS2: (
    <svg viewBox="0 0 60 60" className="w-full h-full">
      <circle cx="30" cy="30" r="22" fill="none" stroke="#f4a02f" strokeWidth="2" />
      <circle cx="30" cy="30" r="14" fill="#f4a02f" opacity="0.2" />
      <circle cx="30" cy="30" r="5" fill="#f4a02f" />
      <line x1="30" y1="8" x2="30" y2="16" stroke="#f4a02f" strokeWidth="2" />
      <line x1="30" y1="44" x2="30" y2="52" stroke="#f4a02f" strokeWidth="2" />
      <line x1="8" y1="30" x2="16" y2="30" stroke="#f4a02f" strokeWidth="2" />
      <line x1="44" y1="30" x2="52" y2="30" stroke="#f4a02f" strokeWidth="2" />
    </svg>
  ),
  LOL: (
    <svg viewBox="0 0 60 60" className="w-full h-full">
      <polygon points="30,3 57,18 57,42 30,57 3,42 3,18" fill="none" stroke="#c89b3c" strokeWidth="2" />
      <polygon points="30,12 48,22 48,38 30,48 12,38 12,22" fill="#c89b3c" opacity="0.2" />
      <polygon points="30,21 39,26.5 39,33.5 30,39 21,33.5 21,26.5" fill="#c89b3c" opacity="0.6" />
    </svg>
  ),
  D2: (
    <svg viewBox="0 0 60 60" className="w-full h-full">
      <path d="M30 5 L50 20 L55 40 L40 55 L20 55 L5 40 L10 20 Z" fill="none" stroke="#c23c2a" strokeWidth="2" />
      <path d="M30 15 L43 25 L47 38 L38 48 L22 48 L13 38 L17 25 Z" fill="#c23c2a" opacity="0.3" />
      <circle cx="30" cy="31" r="8" fill="#c23c2a" opacity="0.7" />
    </svg>
  ),
};

export default function TournamentSection() {
  return (
    <section id="tournaments" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#070712]" />
      <div className="absolute inset-0 grid-overlay opacity-30" />

      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00f5ff]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#b400ff]/40 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#00f5ff]" />
            <Trophy className="w-5 h-5 text-[#00f5ff]" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#00f5ff]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="gradient-text">TOURNAMENT</span>{" "}
            <span className="text-white">HIGHLIGHTS</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Compete or spectate the biggest esports events of the season. Massive prize pools, elite competition.
          </p>
        </div>

        {/* Tournament Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {tournaments.map((t, i) => (
            <TournamentCard key={t.id} tournament={t} index={i} gameIcon={gameIcons[t.image]} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="btn-outline">View All Tournaments</button>
        </div>
      </div>
    </section>
  );
}

function TournamentCard({
  tournament: t,
  index,
  gameIcon,
}: {
  tournament: (typeof tournaments)[0];
  index: number;
  gameIcon: React.ReactNode;
}) {
  return (
    <div
      className="group relative rounded-sm overflow-hidden cursor-pointer"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a1e] transition-all duration-500 group-hover:bg-[#0f0f28]" />

      {/* Gradient accent */}
      <div
        className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
        style={{ background: `linear-gradient(90deg, ${t.gameColor}, transparent)` }}
      />

      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 0%, ${t.gameColor}08 0%, transparent 70%)` }}
      />

      {/* Border */}
      <div className="absolute inset-0 border border-white/5 rounded-sm group-hover:border-white/10 transition-colors duration-300" />

      <div className="relative p-6 flex gap-5">
        {/* Game Icon */}
        <div
          className="flex-shrink-0 w-16 h-16 rounded-sm flex items-center justify-center p-3"
          style={{ background: `${t.gameColor}15`, border: `1px solid ${t.gameColor}30` }}
        >
          {gameIcon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <span className="text-xs font-bold tracking-widest uppercase" style={{ color: t.gameColor }}>
                {t.game}
              </span>
              <h3 className="text-white font-black text-lg leading-tight group-hover:text-[#00f5ff] transition-colors duration-300">
                {t.name}
              </h3>
            </div>
            <StatusBadge status={t.status} color={t.statusColor} />
          </div>

          <p className="text-gray-500 text-sm mb-4 line-clamp-1">{t.description}</p>

          <div className="flex flex-wrap gap-4 text-sm">
            <MetaItem icon={<Trophy className="w-3.5 h-3.5" />} value={t.prize} color="#00ff88" />
            <MetaItem icon={<Users className="w-3.5 h-3.5" />} value={`${t.teams} Teams`} color="#00f5ff" />
            <MetaItem icon={<Calendar className="w-3.5 h-3.5" />} value={t.date} color="#b400ff" />
            <MetaItem icon={<Globe className="w-3.5 h-3.5" />} value={t.region} color="#gray" />
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="relative px-6 py-3 border-t border-white/5 flex items-center justify-between">
        <span className="text-gray-600 text-xs tracking-widest uppercase">Prize Pool</span>
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4" style={{ color: t.gameColor }} />
          <span className="font-black text-xl" style={{ color: t.gameColor }}>
            {t.prize}
          </span>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status, color }: { status: string; color: string }) {
  return (
    <span
      className="flex-shrink-0 px-2.5 py-1 text-xs font-black tracking-widest rounded-sm"
      style={{
        color,
        background: `${color}18`,
        border: `1px solid ${color}40`,
        boxShadow: status === "LIVE" ? `0 0 10px ${color}40` : "none",
      }}
    >
      {status === "LIVE" && (
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-current mr-1.5 animate-pulse" />
      )}
      {status}
    </span>
  );
}

function MetaItem({ icon, value, color }: { icon: React.ReactNode; value: string; color: string }) {
  return (
    <div className="flex items-center gap-1.5 text-gray-400">
      <span style={{ color }}>{icon}</span>
      <span>{value}</span>
    </div>
  );
}
