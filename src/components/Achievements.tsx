"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Database } from "lucide-react";

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-24 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08] scroll-mt-24">
      {/* Section Tag */}
      <div className="flex items-center gap-2 mb-7">
        <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">[ 07 ]</span>
        <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">Milestones</span>
      </div>

      {/* Main Headline */}
      <div className="max-w-2xl mb-12">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F5F5]">
          Technical Accomplishments
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
          Demonstrated problem-solving consistency across data structures, algorithmic complexity, and relational database queries.
        </p>
      </div>

      {/* Accomplishment Card Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Main 300+ Solved Feature Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="lg:col-span-8 p-6 sm:p-8 rounded-2xl border border-white/[0.08] bg-[#0A0A0D] flex flex-col justify-between hover:border-white/[0.18] transition-all group shadow-xl"
        >
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.06] mb-6">
              <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-wider font-semibold">
                Online Programming Platforms
              </span>
              <span className="font-mono text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                Verified Milestone
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex items-baseline gap-3">
                <span className="font-heading text-5xl sm:text-6xl font-extrabold text-[#F5F5F5] tracking-tight">
                  300<span className="text-[#38BDF8]">+</span>
                </span>
                <span className="font-mono text-sm text-[#A1A1AA] uppercase tracking-wider">
                  Problems Solved
                </span>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F5F5] group-hover:text-[#38BDF8] transition-colors">
                Data Structures, Algorithms &amp; SQL
              </h3>

              <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-2xl">
                Solved 300+ coding problems across multiple online programming platforms, covering foundational data structures, algorithmic problem solving, and complex relational SQL querying.
              </p>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 text-xs font-mono rounded-lg border border-white/[0.08] bg-white/[0.02] text-[#E4E4E7]">
                Data Structures
              </span>
              <span className="px-3 py-1 text-xs font-mono rounded-lg border border-white/[0.08] bg-white/[0.02] text-[#E4E4E7]">
                Algorithms
              </span>
              <span className="px-3 py-1 text-xs font-mono rounded-lg border border-white/[0.08] bg-white/[0.02] text-[#E4E4E7]">
                SQL
              </span>
            </div>

            <a
              href="https://leetcode.com/u/RahulPoona_08/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#38BDF8] text-[#050505] font-mono text-xs font-semibold hover:bg-white transition-all shadow-[0_0_15px_rgba(56,189,248,0.2)]"
            >
              <span>View LeetCode Profile</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>

        {/* Side Detail Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-4 p-6 sm:p-8 rounded-2xl border border-white/[0.08] bg-[#0A0A0D] flex flex-col justify-between hover:border-white/[0.18] transition-all space-y-6"
        >
          <div className="space-y-4">
            <span className="font-mono text-xs text-[#71717A] uppercase tracking-wider block">
              Core Competencies
            </span>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg border border-white/[0.08] bg-white/[0.02] text-[#38BDF8] mt-0.5">
                  <Code2 size={16} />
                </div>
                <div>
                  <h4 className="font-mono text-xs font-semibold text-[#F5F5F5] uppercase">
                    Algorithms &amp; Logic
                  </h4>
                  <p className="text-xs text-[#A1A1AA] mt-0.5">
                    Array manipulation, binary search, tree traversals, and dynamic recursion.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg border border-white/[0.08] bg-white/[0.02] text-[#38BDF8] mt-0.5">
                  <Database size={16} />
                </div>
                <div>
                  <h4 className="font-mono text-xs font-semibold text-[#F5F5F5] uppercase">
                    Relational Queries (SQL)
                  </h4>
                  <p className="text-xs text-[#A1A1AA] mt-0.5">
                    Multi-table joins, aggregations, grouping, subqueries, and data normalization.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.06]">
            <a
              href="https://github.com/rahulpoona58-del"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA] hover:text-[#38BDF8] transition-colors"
            >
              <span>Explore GitHub Repositories</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
