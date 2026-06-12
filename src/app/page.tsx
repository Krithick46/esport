import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TournamentSection from "@/components/TournamentSection";
import TeamSection from "@/components/TeamSection";
import MatchScheduleSection from "@/components/MatchScheduleSection";
import StatsSection from "@/components/StatsSection";
import SponsorsSection from "@/components/SponsorsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050510]">
      <Navbar />
      <HeroSection />
      <TournamentSection />
      <TeamSection />
      <MatchScheduleSection />
      <StatsSection />
      <SponsorsSection />
      <CTASection />
      <Footer />
    </main>
  );
}
