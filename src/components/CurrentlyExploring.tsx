"use client";

import { motion } from "framer-motion";

interface ExploringItem {
  num: string;
  title: string;
  description: string;
}

const exploringItems: ExploringItem[] = [
  {
    num: "01",
    title: "AI AGENTS",
    description: "Currently exploring agentic loops, tool calling, and coordinated workflows for automating analytical tasks.",
  },
  {
    num: "02",
    title: "LLM APPLICATIONS",
    description: "Currently exploring retrieval-augmented generation (RAG), vector embeddings, and prompt structuring for data applications.",
  },
  {
    num: "03",
    title: "SYSTEM DESIGN",
    description: "Currently studying core distributed systems concepts, modular API contracts, caching tiers, and database architectures.",
  },
  {
    num: "04",
    title: "ADVANCED DATA ANALYTICS",
    description: "Currently studying deeper statistical techniques, exploratory data analysis workflows, and predictive modeling methods.",
  },
  {
    num: "05",
    title: "CLOUD TECHNOLOGIES",
    description: "Currently exploring containerized development with Docker, cloud storage essentials, and deployment workflows.",
  },
];

export default function CurrentlyExploring() {
  return (
    <section className="py-20 sm:py-24 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08]">
      {/* Section Tag */}
      <div className="flex items-center gap-2 mb-7">
        <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">[ 07 ]</span>
        <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">Active Learning</span>
      </div>

      {/* Main Headline */}
      <div className="max-w-2xl mb-12">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
          Currently Exploring
        </h2>
        <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
          Technical domains and emerging concepts I am actively studying and building prototypes around outside of coursework.
        </p>
      </div>

      {/* Exploring Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {exploringItems.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" as const }}
            className="p-5 sm:p-6 rounded-2xl border border-white/[0.08] bg-[#0A0A0D] flex flex-col justify-between hover:border-white/[0.18] transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                  {item.num}
                </span>
                <span className="font-mono text-[10px] text-[#38BDF8] border border-[#38BDF8]/20 bg-[#38BDF8]/5 px-2 py-0.5 rounded tracking-wider">
                  EXPLORING
                </span>
              </div>

              <h3 className="font-heading text-lg font-bold text-[#F5F5F5] mb-2 leading-snug group-hover:text-[#38BDF8] transition-colors">
                {item.title}
              </h3>

              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
