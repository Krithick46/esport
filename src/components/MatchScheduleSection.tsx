"use client";
import { Calendar, Clock, Tv, ChevronRight } from "lucide-react";

const matches = [
  {
    id: 1,
    game: "VALORANT",
    gameColor: "#ff4655",
    date: "JUN 15",
    time: "18:00 UTC",
    day: "Today",
    dayColor: "#00ff88",
    team1: { name: "PHANTOM WOLVES", tag: "PHW", score: null, color: "#00f5ff" },
    team2: { name: "VOID REAPERS", tag: "VDR", score: null, color: "#b400ff" },
    status: "LIVE",
    viewers: "142K",
    tournament: "World Championship — Semifinals",
  },
  {
    id: 2,
    game: "CS2",
    gameColor: "#f4a02f",
    date: "JUN 15",
    time: "21:00 UTC",
    day: "Today",
    dayColor: "#00ff88",
    team1: { name: "NEON DRAGONS", tag: "NDG", score: null, color: "#00ff88" },
    team2: { name: "IRON FORGE", tag: "IFG", score: null, color: "#f97316" },
    status: "UPCOMING",
    viewers: null,
    tournament: "NEXUS Major — Quarterfinal",
  },
  {
    id: 3,
    game: "LEAGUE OF LEGENDS",
    gameColor: "#c89b3c",
    date: "JUN 16",
    time: "14:00 UTC",
    day: "Tomorrow",
    dayColor: "#00f5ff",
    team1: { name: "SAKURA STRIKE", tag: "SKS", score: 2, color: "#ff69b4" },
    team2: { name: "PHANTOM WOLVES", tag: "PHW", score: 1, color: "#00f5ff" },
    status: "COMPLETED",
    viewers: "88K",
    tournament: "LoL Invitational — Group Stage",
  },
  {
    id: 4,
    game: "DOTA 2",
    gameColor: "#c23c2a",
    date: "JUN 17",
    time: "16:00 UTC",
    day: "Jun 17",
    dayColor: "#b400ff",
    team1: { name: "COSMIC RAGE", tag: "CSR", score: null, color: "#9333ea" },
    team2: { name: "NEON DRAGONS", tag: "NDG", score: null, color: "#00ff88" },
    status: "UPCOMING",
    viewers: null,
    tournament: "Nexus International — Round of 16",
  },
  {
    id: 5,
    game: "VALORANT",
    gameColor: "#ff4655",
    date: "JUN 18",
    time: "19:00 UTC",
    day: "Jun 18",
    dayColor: "#b400ff",
    team1: { name: "VOID REAPERS", tag: "VDR", score: null, color: "#b400ff" },
    team2: { name: "IRON FORGE", tag: "IFG", score: null, color: "#f97316" },
    status: "UPCOMING",
    viewers: null,
    tournament: "World Championship — Finals",
  },
];

function TeamBlock({ team, align }: { team: (typeof matches)[0]["team1"]; align: "left" | "right" }) {
  const isLeft = align === "left";
  return (
    <div className={`flex items-center gap-3 flex-1 ${isLeft ? "" : "flex-row-reverse"}`}>
      {/* Avatar */}
      <div
        className="w-12 h-12 rounded-sm flex items-center justify-center text-xs font-black flex-shrink-0"
        style={{ background: `${team.color}20`, border: `1px solid ${team.color}40`, color: team.color }}
      >
        {team.tag}
      </div>
      {/* Name & Score */}
      <div className={isLeft ? "" : "text-right"}>
        <div className="text-white font-black text-sm leading-tight">{team.name}</div>
        <div className="text-gray-500 text-xs">{team.tag}</div>
      </div>
      {/* Score */}
      {team.score !== null && (
        <div
          className="text-2xl font-black ml-auto mr-0"
          style={{ color: team.color }}
        >
          {team.score}
        </div>
      )}
    </div>
  );
}

function StatusPill({ status, viewers }: { status: string; viewers: string | null }) {
  const config = {
    LIVE: { color: "#00ff88", label: "LIVE" },
    UPCOMING: { color: "#00f5ff", label: "VS" },
    COMPLETED: { color: "#6b7280", label: "FT" },
  }[status] ?? { color: "#6b7280", label: status };

  return (
    <div className="flex flex-col items-center gap-1 flex-shrink-0 w-16">
      <div
        className="px-3 py-1 rounded-sm text-xs font-black tracking-widest"
        style={{
          color: config.color,
          border: `1px solid ${config.color}50`,
          background: `${config.color}15`,
          boxShadow: status === "LIVE" ? `0 0 12px ${config.color}40` : "none",
        }}
      >
        {status === "LIVE" && (
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-current mr-1 animate-pulse" />
        )}
        {config.label}
      </div>
      {viewers && (
        <div className="flex items-center gap-1 text-gray-500 text-xs">
          <Tv className="w-3 h-3" />
          {viewers}
        </div>
      )}
    </div>
  );
}

export default function MatchScheduleSection() {
  return (
    <section id="schedule" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#070712]" />
      <div className="absolute inset-0 grid-overlay opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00ff88]/30 to-transparent" />

      {/* Cyan glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00f5ff]/5 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#00ff88]" />
            <Calendar className="w-5 h-5 text-[#00ff88]" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#00ff88]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="text-white">MATCH</span>{" "}
            <span className="gradient-text-green">SCHEDULE</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Don&apos;t miss a single moment. Track every match across all our active tournaments.
          </p>
        </div>

        {/* Match List */}
        <div className="space-y-3">
          {matches.map((match, index) => (
            <div
              key={match.id}
              className="group relative rounded-sm overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="absolute inset-0 bg-[#0a0a1e] group-hover:bg-[#0c0c22] transition-colors" />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, ${match.gameColor}06 0%, transparent 50%)` }}
              />
              <div
                className="absolute top-0 left-0 bottom-0 w-0.5 transition-all duration-300 group-hover:w-1"
                style={{ background: `linear-gradient(to bottom, ${match.gameColor}, transparent)` }}
              />
              <div className="absolute inset-0 border border-white/5 group-hover:border-white/10 transition-colors" />

              <div className="relative px-6 py-4 flex items-center gap-4 md:gap-6">
                {/* Date/Time */}
                <div className="hidden sm:flex flex-col items-center w-20 flex-shrink-0">
                  <span
                    className="text-xs font-black tracking-widest uppercase"
                    style={{ color: match.dayColor }}
                  >
                    {match.day}
                  </span>
                  <span className="text-gray-600 text-xs mt-0.5">{match.date}</span>
                  <div className="flex items-center gap-1 text-gray-600 text-xs mt-1">
                    <Clock className="w-3 h-3" />
                    {match.time}
                  </div>
                </div>

                {/* Game Tag */}
                <div
                  className="hidden md:flex items-center px-2 py-0.5 rounded-sm text-xs font-black tracking-wide flex-shrink-0 w-24 justify-center"
                  style={{ color: match.gameColor, background: `${match.gameColor}15`, border: `1px solid ${match.gameColor}30` }}
                >
                  {match.game.split(" ")[0]}
                </div>

                {/* Teams */}
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <TeamBlock team={match.team1} align="left" />
                  <StatusPill status={match.status} viewers={match.viewers} />
                  <TeamBlock team={match.team2} align="right" />
                </div>

                {/* Tournament */}
                <div className="hidden lg:block flex-shrink-0 w-48 text-right">
                  <div className="text-gray-600 text-xs line-clamp-2 leading-tight">{match.tournament}</div>
                </div>

                {/* Arrow */}
                <ChevronRight className="w-4 h-4 text-gray-700 group-hover:text-[#00f5ff] transition-colors flex-shrink-0" />
              </div>
            </div>
          ))}
        </div>

        {/* Calendar Link */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-10 p-5 rounded-sm border border-[#00f5ff]/10 bg-[#00f5ff]/[0.03]">
          <div>
            <div className="text-white font-bold">Never miss a match</div>
            <div className="text-gray-500 text-sm">Subscribe to the full schedule in your calendar app</div>
          </div>
          <button className="btn-outline text-xs py-3 px-6 whitespace-nowrap">
            + Add to Calendar
          </button>
        </div>
      </div>
    </section>
  );
}
