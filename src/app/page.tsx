import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CanvasParticles from "@/components/CanvasParticles";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-bg-dark overflow-hidden flex flex-col justify-between">
      {/* High-fidelity Canvas Particle Network Background */}
      <CanvasParticles />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Sections */}
      <div className="flex-1 w-full flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Achievements />
        <Contact />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
