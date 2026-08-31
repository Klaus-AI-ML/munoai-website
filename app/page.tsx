import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import ReportsSection from "@/components/ReportsSection";
import RecognitionsSection from "@/components/RecognitionsSection";
import TeamSection from "@/components/TeamSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <ReportsSection />
      <RecognitionsSection />
      <TeamSection />
      <Footer />
    </main>
  );
}
