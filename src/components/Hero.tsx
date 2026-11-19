"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import TechnicalCanvas from "./TechnicalCanvas";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col justify-between pt-32 pb-10 px-6 sm:px-8 max-w-6xl mx-auto w-full overflow-hidden"
    >
      {/* Background technical canvas & subtle radial lighting */}
      <TechnicalCanvas />
      
      {/* Very subtle background radial light */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-[#38BDF8]/5 via-[#818CF8]/5 to-transparent blur-3xl pointer-events-none -z-10" 
        aria-hidden="true"
      />

      {/* Main Content Area */}
      <div className="relative z-10 flex flex-col justify-center my-auto pt-6">
        {/* Status Line */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="inline-flex items-center gap-2 mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
            Open to software & technology opportunities
          </span>
        </motion.div>

        {/* Hero Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="space-y-3"
        >
          <h1 className="font-heading text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tighter text-[#F5F5F5] uppercase leading-[0.95]">
            Rahul Poona
          </h1>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 font-mono text-xs sm:text-sm text-[#A1A1AA] tracking-wider uppercase">
            <span className="text-[#38BDF8] font-semibold">Software Developer</span>
            <span className="text-white/20">•</span>
            <span>Data</span>
            <span className="text-white/20">•</span>
            <span>AI</span>
            <span className="text-white/20">•</span>
            <span>Full Stack</span>
          </div>
        </motion.div>

        {/* Editorial Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mt-6 text-base sm:text-lg text-[#A1A1AA] max-w-xl font-normal leading-relaxed"
        >
          Final-year Computer Science student building real-world software,
          data-driven products, and intelligent systems.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F5F5F5] text-[#050505] text-xs font-semibold uppercase tracking-wider hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all"
          >
            <span>View My Work</span>
            <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
          </a>

          <a
            href="/Rahul-Poona-Resume.pdf"
            download="Rahul-Poona-Resume.pdf"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/[0.12] bg-white/[0.03] text-[#F5F5F5] text-xs font-semibold uppercase tracking-wider hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/5 hover:text-[#38BDF8] transition-all"
          >
            <span>Download Resume</span>
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>

      {/* Horizontal Technical Metadata Strip (Replaces old 2x2 stats cards) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 pt-10 border-t border-white/[0.08] mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4"
      >
        <div className="flex flex-col">
          <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest">Status</span>
          <span className="font-mono text-xs text-[#F5F5F5] mt-1">Final-Year Student</span>
        </div>

        <div className="flex flex-col">
          <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest">Specialization</span>
          <span className="font-mono text-xs text-[#F5F5F5] mt-1">Big Data Analytics</span>
        </div>

        <div className="flex flex-col">
          <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest">Institution</span>
          <span className="font-mono text-xs text-[#F5F5F5] mt-1">Parul University</span>
        </div>

        <div className="flex flex-col">
          <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest">Timeline</span>
          <span className="font-mono text-xs text-[#F5F5F5] mt-1">2023 — 2027</span>
        </div>
      </motion.div>
    </section>
  );
}
