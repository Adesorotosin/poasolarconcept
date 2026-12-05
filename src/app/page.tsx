import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import StoryExperienceSection from "@/components/sections/StoryExperienceSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import ProcessSection from "@/components/sections/ProcessSection";
import SavingsCalculatorSection from "@/components/sections/SavingsCalculatorSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import QuoteInvitationSection from "@/components/sections/QuoteInvitationSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#120D0A] selection:bg-[#C86D44] selection:text-white">
      <Navbar />
      <HeroSection />
      <StoryExperienceSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <SavingsCalculatorSection />
      <ProjectsSection />
      <TestimonialsSection />
      <QuoteInvitationSection />
      <Footer />
    </main>
  );
}
