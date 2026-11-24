"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Process", href: "#process" },
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="transition-transform group-hover:scale-110"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 15 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="transition-transform group-hover:scale-110"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      // Section highlight
      const sections = navLinks.map((l) => l.href.substring(1));
      let current = "";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            current = section;
            break;
          }
        }
      }
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-[#050505]/85 backdrop-blur-md border-b border-white/[0.06]"
            : "py-5 sm:py-6 bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Left Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F5F5F5]"
          >
            <span className="font-heading text-base font-bold tracking-tight">Rahul Poona</span>
            <span className="hidden sm:inline-block font-mono text-[11px] text-[#71717A] border border-white/[0.08] px-2 py-0.5 rounded-full group-hover:border-[#38BDF8]/40 group-hover:text-[#38BDF8] transition-colors">
              CS &apos;27
            </span>
          </a>

          {/* Center Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#0A0A0D]/75 border border-white/[0.08] px-3 py-1.5 rounded-full backdrop-blur-sm">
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
                  className={`relative px-3 py-1 text-xs font-medium rounded-full transition-colors duration-200 ${
                    isActive
                      ? "text-[#F5F5F5] font-semibold"
                      : "text-[#A1A1AA] hover:text-[#F5F5F5]"
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-0 bg-white/[0.08] rounded-full -z-10" />
                  )}
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href="https://www.linkedin.com/in/rahul-poona-438a24344/"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-2 rounded-lg text-[#A1A1AA] hover:text-[#38BDF8] hover:bg-white/[0.05] transition-all"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={15} />
            </a>

            <a
              href="https://github.com/rahulpoona58-del"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-2 rounded-lg text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-white/[0.05] transition-all"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={15} />
            </a>

            <a
              href="/Rahul-Poona-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Rahul-Poona-Resume.pdf"
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-lg border border-white/[0.12] bg-white/[0.03] text-[#F5F5F5] hover:border-[#38BDF8]/40 hover:bg-[#38BDF8]/5 hover:text-[#38BDF8] transition-all"
            >
              <span>Resume</span>
              <ArrowUpRight size={13} className="opacity-70" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 sm:hidden">
            <a
              href="/Rahul-Poona-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Rahul-Poona-Resume.pdf"
              className="text-xs px-2.5 py-1 rounded border border-white/10 text-[#A1A1AA]"
            >
              Resume
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-lg border border-white/[0.08] text-[#F5F5F5] hover:bg-white/[0.05]"
              aria-label="Toggle navigation"
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-[#050505]/95 backdrop-blur-xl flex flex-col justify-center px-8 transition-all duration-300 lg:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col space-y-4 max-w-xs">
          <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">
            Navigation
          </span>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className="font-heading text-lg font-bold text-[#F5F5F5] hover:text-[#38BDF8] transition-colors"
            >
              {link.name}
            </a>
          ))}

          <div className="pt-5 border-t border-white/[0.08] flex flex-col gap-2.5">
            <a
              href="https://www.linkedin.com/in/rahul-poona-438a24344/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-[#A1A1AA] hover:text-[#38BDF8]"
            >
              <LinkedinIcon size={16} />
              <span>LinkedIn Profile</span>
            </a>
            <a
              href="https://github.com/rahulpoona58-del"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-[#A1A1AA] hover:text-white"
            >
              <GithubIcon size={16} />
              <span>@rahulpoona58-del on GitHub</span>
            </a>
            <a
              href="https://leetcode.com/u/RahulPoona_08/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-[#A1A1AA] hover:text-[#38BDF8]"
            >
              <span>&gt; LeetCode (300+ Solved)</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
