import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";
import BuildProcess from "@/components/BuildProcess";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import CurrentlyExploring from "@/components/CurrentlyExploring";
import GitHubSection from "@/components/GitHubSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-[#050505] text-[#F5F5F5] flex flex-col justify-between selection:bg-[#38BDF8]/20 selection:text-[#38BDF8]">
      {/* Minimal Sticky Navigation */}
      <Navbar />

      {/* Main Editorial Sections */}
      <div className="flex-1 w-full flex flex-col">
        <Hero />
        <About />
        <Projects />
        <TechStack />
        <BuildProcess />
        <Education />
        <Certifications />
        <CurrentlyExploring />
        <GitHubSection />
        <Contact />
      </div>

      {/* Minimal Footer */}
      <Footer />
    </main>
  );
}
