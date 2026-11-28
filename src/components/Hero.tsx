"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, User } from "lucide-react";
import Image from "next/image";
import TechnicalCanvas from "./TechnicalCanvas";

const GithubIcon = ({ size = 14 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 14 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[88vh] flex flex-col justify-between pt-24 sm:pt-28 pb-8 px-6 sm:px-8 max-w-6xl mx-auto w-full overflow-hidden"
    >
      {/* Background technical canvas & subtle radial lighting */}
      <TechnicalCanvas />

      {/* Subtle background ambient light */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[360px] bg-gradient-to-tr from-[#38BDF8]/5 via-[#818CF8]/5 to-transparent blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* Main Content Area: Responsive Grid */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto pt-4 sm:pt-6">
        {/* Left / Primary Text Column */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-center">
          {/* Status Line */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" as const }}
            className="inline-flex items-center gap-2 mb-5 self-start px-3 py-1 rounded-full border border-emerald-500/25 bg-emerald-500/5 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-emerald-400 font-semibold">
              Open to Opportunities
            </span>
          </motion.div>

          {/* Hero Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="space-y-3"
          >
            <h1 className="font-heading text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tighter text-[#F5F5F5] uppercase leading-[0.92]">
              Rahul Poona
            </h1>

            <div className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1 pt-1 font-mono text-xs sm:text-sm text-[#A1A1AA] tracking-wider uppercase">
              <span className="text-[#38BDF8] font-bold">Software Developer</span>
              <span className="text-white/20">|</span>
              <span className="text-[#F5F5F5] font-semibold">Data Analytics</span>
            </div>
          </motion.div>

          {/* Editorial Subtitle from Resume */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" as const }}
            className="mt-5 text-base sm:text-lg text-[#A1A1AA] max-w-xl font-normal leading-relaxed"
          >
            Final-year B.Tech Computer Science Engineering student with hands-on experience in software development, backend API development, data analytics, and machine learning.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" as const }}
            className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F5F5F5] text-[#050505] text-xs font-semibold uppercase tracking-wider hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all"
            >
              <span>View My Work</span>
              <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
            </a>

            <a
              href="/Rahul-Poona-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Rahul-Poona-Resume.pdf"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/[0.12] bg-white/[0.03] text-[#F5F5F5] text-xs font-semibold uppercase tracking-wider hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/5 hover:text-[#38BDF8] transition-all"
            >
              <span>Download Resume</span>
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </motion.div>

          {/* Quick Social / Verified Links */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38, ease: "easeOut" as const }}
            className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-mono text-[#A1A1AA]"
          >
            <a
              href="https://github.com/rahulpoona58-del"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
            >
              <GithubIcon size={14} />
              <span>GitHub</span>
            </a>
            <span className="text-white/10">•</span>
            <a
              href="https://www.linkedin.com/in/rahul-poona-438a24344/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
            >
              <LinkedinIcon size={14} />
              <span>LinkedIn</span>
            </a>
            <span className="text-white/10">•</span>
            <a
              href="https://leetcode.com/u/RahulPoona_08/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
            >
              <span className="text-[#38BDF8] font-bold">&gt;</span>
              <span>LeetCode (300+)</span>
            </a>
          </motion.div>
        </div>

        {/* Right / Profile Image Column: Configured for real photo replacement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" as const }}
          className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[320px] aspect-[4/5] rounded-2xl overflow-hidden border border-white/[0.12] bg-[#0A0A0D] group shadow-xl">
            {!imgError ? (
              <Image
                src="/images/rahul-profile.jpg"
                alt="Rahul Poona — Professional Profile Photo"
                fill
                priority
                sizes="(max-width: 640px) 260px, (max-width: 1024px) 300px, 320px"
                className="object-cover object-center contrast-[1.02] group-hover:scale-105 transition-all duration-700 ease-out"
                onError={() => setImgError(true)}
              />
            ) : (
              /* Clean Geometric Fallback Placeholder (No fake avatar) */
              <div className="w-full h-full flex flex-col items-center justify-center bg-[#0D0D12] text-[#71717A] p-6 text-center space-y-3">
                <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center bg-white/[0.03] text-[#A1A1AA]">
                  <User size={24} />
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-xs text-[#F5F5F5] block">
                    Rahul Poona
                  </span>
                  <span className="font-mono text-[10px] text-[#71717A] block">
                    Profile Photo Slot
                  </span>
                </div>
              </div>
            )}

            {/* Subtle Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent opacity-75 pointer-events-none" />

            {/* Corner Technical Marks */}
            <div className="absolute top-3 left-3 font-mono text-[9px] text-[#71717A] tracking-widest uppercase">
              + PORTRAIT
            </div>
            <div className="absolute top-3 right-3 font-mono text-[9px] text-[#71717A] tracking-widest">
              CS // 2027
            </div>

            {/* Floating Technical Label Tag */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-2 rounded-xl bg-[#050505]/90 backdrop-blur-md border border-white/[0.1]">
              <div className="flex flex-col">
                <span className="font-mono text-[11px] text-[#F5F5F5] uppercase tracking-wider font-semibold">
                  Rahul Poona
                </span>
                <span className="font-mono text-[10px] text-[#71717A]">
                  Parul University
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#38BDF8] border border-[#38BDF8]/30 bg-[#38BDF8]/5 px-2 py-0.5 rounded">
                Developer
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Horizontal Technical Metadata Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 pt-6 sm:pt-8 border-t border-white/[0.08] mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4"
      >
        <div className="flex flex-col">
          <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest">Status</span>
          <span className="font-mono text-xs text-[#F5F5F5] mt-1">Final-Year Student</span>
        </div>

        <div className="flex flex-col">
          <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest">Program</span>
          <span className="font-mono text-xs text-[#F5F5F5] mt-1">B.Tech in CSE</span>
        </div>

        <div className="flex flex-col">
          <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest">Institution</span>
          <span className="font-mono text-xs text-[#F5F5F5] mt-1">Parul University, Vadodara</span>
        </div>

        <div className="flex flex-col">
          <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest">Timeline</span>
          <span className="font-mono text-xs text-[#38BDF8] mt-1">2023 — 2027</span>
        </div>
      </motion.div>
    </section>
  );
}
