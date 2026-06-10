"use client";

import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Download } from "lucide-react";

// Inline social SVGs for robust builds
const Github = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Monitor scroll for styling navbar and active section
  useEffect(() => {
    const handleScroll = () => {
      // Navbar background transparency control
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Active section highlight tracking
      const sections = navLinks.map((link) => link.href.substring(1));
      let currentSection = "";

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Adjust threshold based on layout height
          if (rect.top <= 120 && rect.bottom >= 120) {
            currentSection = section;
            break;
          }
        }
      }
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Trigger initial
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    // Optional implementation of dark class on HTML
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("light-mode");
    }
  };

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-bg-dark/85 border-b border-white/5 py-4 backdrop-blur-md"
            : "bg-transparent py-6 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#home"
            className="text-2xl font-bold tracking-tight bg-gradient-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent transition-all duration-300 hover:scale-105"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              setActiveSection("");
            }}
          >
            Rahul.
          </a>

          {/* Center Links - Desktop */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => {
              const id = link.href.substring(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`text-sm font-medium transition-all duration-200 hover:text-accent-cyan relative py-1 ${
                    isActive ? "text-accent-blue font-semibold" : "text-text-secondary"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-accent-blue to-accent-cyan shadow-[0_0_8px_rgba(0,194,255,0.8)]" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Controls - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-white/10 hover:border-accent-cyan/30 text-text-secondary hover:text-accent-cyan hover:shadow-glow-cyan-sm transition-all duration-200 cursor-pointer"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* GitHub */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-white/10 hover:border-accent-blue/30 text-text-secondary hover:text-accent-blue hover:shadow-glow-blue-sm transition-all duration-200"
              aria-label="GitHub Profile"
            >
              <Github size={18} />
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-white/10 hover:border-accent-blue/30 text-text-secondary hover:text-accent-blue hover:shadow-glow-blue-sm transition-all duration-200"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={18} />
            </a>

            {/* Resume Download Button */}
            <a
              href="/resume.pdf"
              download="Rahul_Poona_Resume.pdf"
              className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan text-white hover:shadow-glow-cyan transition-all duration-300 hover:scale-105"
            >
              <Download size={14} />
              Resume
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center space-x-3 lg:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-white/10 text-text-secondary transition-all"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full border border-white/10 text-text-primary hover:border-accent-cyan/30 hover:text-accent-cyan transition-all duration-200"
              aria-label="Open menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer Overlay */}
      <div
        className={`fixed inset-0 z-45 bg-bg-dark/95 backdrop-blur-lg flex flex-col justify-center items-center transition-all duration-500 lg:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center space-y-6 w-full max-w-sm px-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className="text-xl font-medium text-text-secondary hover:text-accent-cyan transition-colors"
            >
              {link.name}
            </a>
          ))}

          <div className="w-full h-[1px] bg-white/10 my-4" />

          {/* Mobile Socials and Resume */}
          <div className="flex items-center space-x-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-white/10 text-text-secondary hover:text-accent-blue transition-all"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-white/10 text-text-secondary hover:text-accent-blue transition-all"
            >
              <Linkedin size={20} />
            </a>
          </div>

          <a
            href="/resume.pdf"
            download="Rahul_Poona_Resume.pdf"
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan text-white font-semibold text-sm hover:shadow-glow-cyan transition-all"
          >
            <Download size={16} />
            Download Resume
          </a>
        </div>
      </div>
    </>
  );
}
