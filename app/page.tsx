import DarkGridBackground from "@/components/DarkGridBackground";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PillarsSection from "@/components/PillarsSection";
import StatsSection from "@/components/StatsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <DarkGridBackground>
        <HeroSection />
      </DarkGridBackground>
      <PillarsSection />
      <StatsSection />
      <CTASection />
      <Footer />
    </main>
  );
}
