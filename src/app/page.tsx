import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import StoryExperienceSection from "@/components/sections/StoryExperienceSection";
import SolarProductionCalculatorSection from "@/components/sections/SolarProductionCalculatorSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SolarProductsSection from "@/components/sections/SolarProductsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import QuoteInvitationSection from "@/components/sections/QuoteInvitationSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#120D0A] selection:bg-[#C86D44] selection:text-white">
      <Navbar />
      <HeroSection />
      <StoryExperienceSection />
      <SolarProductionCalculatorSection />
      <SolarProductsSection />
      <ProjectsSection />
      <TestimonialsSection />
      <QuoteInvitationSection />
      <Footer />
    </main>
  );
}
