"use client";
import { Shield, Star, TrendingUp, Crosshair } from "lucide-react";

const teams = [
  {
    id: 1,
    name: "PHANTOM WOLVES",
    tag: "PHW",
    region: "North America",
    wins: 847,
    losses: 203,
    rank: 1,
    rating: 2847,
    color: "#00f5ff",
    gradient: "from-[#00f5ff]/20 to-transparent",
    members: [
      { name: "ShadowX", role: "IGL", kd: "1.42", country: "🇺🇸" },
      { name: "NovaBlade", role: "AWP", kd: "1.38", country: "🇨🇦" },
      { name: "VortexQ", role: "Entry", kd: "1.31", country: "🇺🇸" },
      { name: "CrypticK", role: "Support", kd: "1.19", country: "🇲🇽" },
      { name: "ZeroPoint", role: "Lurk", kd: "1.27", country: "🇧🇷" },
    ],
  },
  {
    id: 2,
    name: "VOID REAPERS",
    tag: "VDR",
    region: "Europe",
    wins: 792,
    losses: 218,
    rank: 2,
    rating: 2741,
    color: "#b400ff",
    gradient: "from-[#b400ff]/20 to-transparent",
    members: [
      { name: "NightHawk", role: "IGL", kd: "1.35", country: "🇩🇪" },
      { name: "Eclipse", role: "Sniper", kd: "1.44", country: "🇫🇷" },
      { name: "Phantom7", role: "Entry", kd: "1.28", country: "🇪🇸" },
      { name: "Mirage", role: "Support", kd: "1.15", country: "🇳🇱" },
      { name: "Tempest", role: "Lurk", kd: "1.22", country: "🇸🇪" },
    ],
  },
  {
    id: 3,
    name: "NEON DRAGONS",
    tag: "NDG",
    region: "Asia-Pacific",
    wins: 765,
    losses: 245,
    rank: 3,
    rating: 2698,
    color: "#00ff88",
    gradient: "from-[#00ff88]/20 to-transparent",
    members: [
      { name: "DragonsX", role: "IGL", kd: "1.41", country: "🇰🇷" },
      { name: "Sakura", role: "AWP", kd: "1.36", country: "🇯🇵" },
      { name: "TigerAce", role: "Entry", kd: "1.30", country: "🇨🇳" },
      { name: "Lotus", role: "Support", kd: "1.18", country: "🇹🇼" },
      { name: "StormKi", role: "Lurk", kd: "1.24", country: "🇸🇬" },
    ],
  },
];

const roleIcons: Record<string, React.ReactNode> = {
  IGL: <Shield className="w-3 h-3" />,
  AWP: <Crosshair className="w-3 h-3" />,
  Sniper: <Crosshair className="w-3 h-3" />,
  Entry: <TrendingUp className="w-3 h-3" />,
  Support: <Star className="w-3 h-3" />,
  Lurk: <Star className="w-3 h-3" />,
};

const roleColors: Record<string, string> = {
  IGL: "#00f5ff",
  AWP: "#ff4655",
  Sniper: "#ff4655",
  Entry: "#00ff88",
  Support: "#f4a02f",
  Lurk: "#b400ff",
};

function TeamShieldSVG({ tag, color }: { tag: string; color: string }) {
  return (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      <defs>
        <linearGradient id={`tg-${tag}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.8" />
          <stop offset="100%" stopColor={color} stopOpacity="0.2" />
        </linearGradient>
        <filter id={`tglow-${tag}`}>
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <path
        d="M50 5 L90 22 L90 65 C90 90 50 115 50 115 C50 115 10 90 10 65 L10 22 Z"
        fill={`url(#tg-${tag})`}
        stroke={color}
        strokeWidth="1.5"
        filter={`url(#tglow-${tag})`}
      />
      <path
        d="M50 18 L78 31 L78 65 C78 83 50 102 50 102 C50 102 22 83 22 65 L22 31 Z"
        fill="rgba(0,0,0,0.4)"
        stroke={color}
        strokeWidth="0.5"
        strokeOpacity="0.5"
      />
      <text
        x="50"
        y="68"
        textAnchor="middle"
        fill={color}
        fontSize="18"
        fontWeight="900"
        fontFamily="monospace"
        letterSpacing="2"
        filter={`url(#tglow-${tag})`}
      >
        {tag}
      </text>
    </svg>
  );
}

function PlayerAvatar({ name, color }: { name: string; color: string }) {
  const initials = name.slice(0, 2).toUpperCase();
  const hash = name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const shapes = ["polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)", "polygon(50% 0%, 95% 35%, 82% 90%, 18% 90%, 5% 35%)"];
  const clipPath = shapes[hash % shapes.length];
  return (
    <div
      className="w-10 h-10 flex items-center justify-center text-xs font-black"
      style={{
        background: `linear-gradient(135deg, ${color}44, ${color}11)`,
        border: `1px solid ${color}60`,
        clipPath,
        color,
      }}
    >
      {initials}
    </div>
  );
}

export default function TeamSection() {
  return (
    <section id="teams" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#050510]" />

      {/* Purple glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#b400ff]/5 blur-[150px] rounded-full" />

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#b400ff]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#b400ff]" />
            <Shield className="w-5 h-5 text-[#b400ff]" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#b400ff]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="text-white">ELITE</span>{" "}
            <span className="neon-text-purple">SQUADS</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Meet the world&apos;s top esports teams competing under the NEXUS ARENA banner.
          </p>
        </div>

        {/* Teams */}
        <div className="space-y-6">
          {teams.map((team, index) => (
            <div
              key={team.id}
              className="group relative rounded-sm overflow-hidden cursor-pointer transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-[#0a0a1e]" />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at 0% 50%, ${team.color}08 0%, transparent 60%)` }}
              />
              <div
                className="absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 group-hover:w-1.5"
                style={{ background: team.color }}
              />
              <div className="absolute inset-0 border border-white/5 group-hover:border-white/10 transition-colors" />

              <div className="relative p-6 flex flex-col lg:flex-row gap-8">
                {/* Team Identity */}
                <div className="flex items-center gap-6 lg:w-64 flex-shrink-0">
                  {/* Rank */}
                  <div className="flex-shrink-0 text-center">
                    <div className="text-4xl font-black" style={{ color: team.color }}>
                      #{team.rank}
                    </div>
                    <div className="text-gray-600 text-xs uppercase tracking-widest">Rank</div>
                  </div>

                  {/* Shield */}
                  <div className="w-20 h-24 flex-shrink-0">
                    <TeamShieldSVG tag={team.tag} color={team.color} />
                  </div>

                  {/* Name */}
                  <div>
                    <div className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-1">
                      {team.region}
                    </div>
                    <div
                      className="font-black text-lg leading-tight group-hover:transition-colors"
                      style={{ color: team.color }}
                    >
                      {team.name}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs text-green-400">{team.wins}W</span>
                      <span className="text-gray-600 text-xs">/</span>
                      <span className="text-xs text-red-400">{team.losses}L</span>
                      <span className="text-gray-600 text-xs">•</span>
                      <span className="text-xs font-bold" style={{ color: team.color }}>
                        {team.rating} ELO
                      </span>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="hidden lg:block w-px bg-white/5 self-stretch" />

                {/* Players */}
                <div className="flex-1">
                  <div className="text-xs font-bold tracking-widest uppercase text-gray-600 mb-4">Roster</div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                    {team.members.map((player) => (
                      <PlayerCard key={player.name} player={player} teamColor={team.color} />
                    ))}
                  </div>
                </div>

                {/* Win Rate */}
                <div className="hidden lg:flex flex-col items-center justify-center lg:w-32 flex-shrink-0">
                  <WinRateCircle
                    wins={team.wins}
                    losses={team.losses}
                    color={team.color}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlayerCard({ player, teamColor }: { player: { name: string; role: string; kd: string; country: string }; teamColor: string }) {
  const roleColor = roleColors[player.role] || teamColor;
  return (
    <div className="group/player flex flex-col items-center gap-2 p-3 rounded-sm bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-200 hover:bg-white/[0.04]">
      <PlayerAvatar name={player.name} color={teamColor} />
      <div className="text-center">
        <div className="text-white text-xs font-bold">{player.name}</div>
        <div className="flex items-center justify-center gap-1 mt-0.5">
          <span style={{ color: roleColor }}>{roleIcons[player.role]}</span>
          <span className="text-xs font-semibold" style={{ color: roleColor }}>
            {player.role}
          </span>
        </div>
        <div className="text-gray-500 text-xs mt-1">
          K/D: <span className="text-white font-bold">{player.kd}</span>
        </div>
        <div className="text-sm">{player.country}</div>
      </div>
    </div>
  );
}

function WinRateCircle({ wins, losses, color }: { wins: number; losses: number; color: string }) {
  const total = wins + losses;
  const rate = Math.round((wins / total) * 100);
  const circumference = 2 * Math.PI * 28;
  const progress = (rate / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-20 h-20">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
          <circle
            cx="32"
            cy="32"
            r="28"
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeDasharray={`${progress} ${circumference}`}
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 4px ${color})` }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-black text-lg" style={{ color }}>{rate}%</span>
        </div>
      </div>
      <span className="text-gray-600 text-xs uppercase tracking-widest">Win Rate</span>
    </div>
  );
}
