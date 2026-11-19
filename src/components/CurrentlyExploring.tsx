"use client";

import { motion } from "framer-motion";

interface RoadmapItem {
  status: "BUILDING" | "EXPLORING" | "LEARNING" | "PROTOTYPING";
  title: string;
  focus: string;
}

const roadmapItems: RoadmapItem[] = [
  {
    status: "BUILDING",
    title: "AI Agents & Autonomous Workflows",
    focus: "Experimenting with tool calling, multi-agent coordination, and stateful agentic loops for automation.",
  },
  {
    status: "EXPLORING",
    title: "LLM Applications & RAG Architectures",
    focus: "Investigating context augmentation, vector database retrieval, and semantic reranking pipelines.",
  },
  {
    status: "LEARNING",
    title: "Distributed System Design",
    focus: "Studying scalable microservice patterns, database partitioning, and asynchronous message brokers.",
  },
  {
    status: "EXPLORING",
    title: "Advanced Data Analytics & DAX",
    focus: "Deepening multi-dimensional data models, time-series forecasting, and high-performance querying.",
  },
  {
    status: "LEARNING",
    title: "Cloud-Native Infrastructure",
    focus: "Working with container orchestration, cloud storage tiers, and automated CI/CD deployments.",
  },
];

export default function CurrentlyExploring() {
  return (
    <section className="py-24 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08]">
      {/* Section Tag */}
      <div className="flex items-center gap-2 mb-8">
        <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">[ 07 ]</span>
        <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">Technical Roadmap</span>
      </div>

      {/* Main Headline */}
      <div className="max-w-2xl mb-14">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
          Currently Exploring
        </h2>
        <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
          Active areas of curiosity, study, and prototype development outside of formal coursework.
        </p>
      </div>

      {/* Roadmap Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {roadmapItems.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" as const }}
            className="p-6 rounded-xl border border-white/[0.08] bg-[#0A0A0D] flex flex-col justify-between hover:border-white/[0.18] transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[10px] text-[#38BDF8] border border-[#38BDF8]/20 bg-[#38BDF8]/5 px-2 py-0.5 rounded tracking-wider">
                  {item.status}
                </span>
                <span className="font-mono text-[10px] text-[#71717A]">
                  0{index + 1}
                </span>
              </div>

              <h3 className="font-heading text-lg font-bold text-[#F5F5F5] mb-2 leading-snug">
                {item.title}
              </h3>

              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                {item.focus}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
