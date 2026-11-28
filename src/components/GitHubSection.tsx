"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Terminal } from "lucide-react";

export default function GitHubSection() {
  return (
    <section className="py-20 sm:py-24 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08]">
      {/* Section Tag */}
      <div className="flex items-center gap-2 mb-7">
        <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">[ 08 ]</span>
        <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">Open Source</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Heading and Description */}
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
            Code on GitHub
          </h2>
          <p className="text-sm text-[#A1A1AA] leading-relaxed">
            Project repositories, algorithmic implementations, and exploratory data scripts hosted under my personal GitHub profile.
          </p>

          <div className="pt-2">
            <a
              href="https://github.com/rahulpoona58-del"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/[0.12] bg-white/[0.03] text-[#F5F5F5] font-mono text-xs hover:border-[#38BDF8]/40 hover:bg-[#38BDF8]/5 hover:text-[#38BDF8] transition-all"
            >
              <span>@rahulpoona58-del on GitHub</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* Right Column: Terminal View */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" as const }}
          className="lg:col-span-6 rounded-2xl border border-white/[0.08] bg-[#0A0A0D] p-5 font-mono text-xs shadow-xl"
        >
          {/* Terminal Title Bar */}
          <div className="flex items-center justify-between pb-3.5 border-b border-white/[0.06] mb-4 text-[#71717A]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              <span className="ml-2 text-[11px] text-[#A1A1AA]">profile.sh</span>
            </div>
            <Terminal size={13} />
          </div>

          {/* Terminal Content */}
          <div className="space-y-2 text-[#A1A1AA]">
            <p>
              <span className="text-[#38BDF8]">$</span> gh profile --user rahulpoona58-del
            </p>
            <p className="text-[#F5F5F5]">
              {">"} Developer: <span className="text-[#38BDF8]">Rahul Poona</span>
            </p>
            <p>
              {">"} Affiliation: Parul University, Vadodara
            </p>
            <p>
              {">"} Program: B.Tech in Computer Science Engineering &apos;27
            </p>
            <p>
              {">"} Key Projects: Vendor Data Quality &amp; Trust Analytics &bull; Global Pandemic Intelligence System
            </p>
            <p>
              {">"} Accomplishment: 300+ Coding Problems Solved (DSA &amp; SQL across online platforms)
            </p>
            <p className="pt-2 text-[11px] text-[#71717A]">
              [Status: Open to software &amp; data engineering opportunities]
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
