"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Mail } from "lucide-react";

// Inline social SVGs for robust builds
const Github = ({ size = 18, className = "" }: { size?: number; className?: string }) => (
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

const Linkedin = ({ size = 18, className = "" }: { size?: number; className?: string }) => (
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

const Instagram = ({ size = 18, className = "" }: { size?: number; className?: string }) => (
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
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentYear = new Date().getFullYear();

  const handleLinkClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-[#020509] border-t border-white/5 py-12 px-6 lg:px-12 mt-12 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center space-y-8 text-center">
        
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="text-2xl font-bold tracking-tight bg-gradient-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent transition-transform hover:scale-105"
        >
          Rahul.
        </a>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 max-w-2xl text-xs sm:text-sm text-text-secondary">
          <a href="#about" onClick={(e) => { e.preventDefault(); handleLinkClick("#about"); }} className="hover:text-accent-cyan transition-colors">About</a>
          <a href="#skills" onClick={(e) => { e.preventDefault(); handleLinkClick("#skills"); }} className="hover:text-accent-cyan transition-colors">Skills</a>
          <a href="#projects" onClick={(e) => { e.preventDefault(); handleLinkClick("#projects"); }} className="hover:text-accent-cyan transition-colors">Projects</a>
          <a href="#education" onClick={(e) => { e.preventDefault(); handleLinkClick("#education"); }} className="hover:text-accent-cyan transition-colors">Education</a>
          <a href="#certifications" onClick={(e) => { e.preventDefault(); handleLinkClick("#certifications"); }} className="hover:text-accent-cyan transition-colors">Certifications</a>
          <a href="#achievements" onClick={(e) => { e.preventDefault(); handleLinkClick("#achievements"); }} className="hover:text-accent-cyan transition-colors">Achievements</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); handleLinkClick("#contact"); }} className="hover:text-accent-cyan transition-colors">Contact</a>
        </div>

        {/* Social Icons */}
        <div className="flex items-center space-x-5">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-text-secondary hover:text-white transition-all hover:scale-110"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-text-secondary hover:text-accent-blue transition-all hover:scale-110"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-text-secondary hover:text-rose-500 transition-all hover:scale-110"
            aria-label="Instagram"
          >
            <Instagram size={18} />
          </a>
          <a
            href="mailto:rahulpoona.dev@gmail.com"
            className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-text-secondary hover:text-accent-cyan transition-all hover:scale-110"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-[11px] sm:text-xs text-text-secondary max-w-md leading-relaxed">
          &copy; {currentYear} Rahul Poona. Built with Next.js, React, Tailwind CSS, and Framer Motion. All rights reserved.
        </p>
      </div>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 p-3 rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan text-white shadow-glow-cyan z-40 transition-transform duration-200 hover:scale-110 cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
