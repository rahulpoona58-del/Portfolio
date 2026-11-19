"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface TechCategory {
  category: string;
  items: string[];
}

const techData: TechCategory[] = [
  {
    category: "Languages",
    items: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "C"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    items: ["FastAPI", "Node.js", "Express.js", "REST APIs", "Flask"],
  },
  {
    category: "Data & AI",
    items: ["Pandas", "NumPy", "TensorFlow", "Scikit-learn", "OpenCV", "Power BI"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    category: "Tools & Infrastructure",
    items: ["Git", "GitHub", "Docker", "AWS", "VS Code", "Postman", "MQTT"],
  },
];

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section id="stack" className="py-28 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08]">
      {/* Section Tag */}
      <div className="flex items-center gap-2 mb-8">
        <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">[ 03 ]</span>
        <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">Capabilities</span>
      </div>

      {/* Main Headline */}
      <div className="max-w-2xl mb-16">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F5F5]">
          Tools I Build With
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
          A dedicated software and data stack tested across university coursework, machine learning pipelines, and production projects.
        </p>
      </div>

      {/* Interactive Tech Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {techData.map((group) => {
          const isSelected = activeCategory === group.category;
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: "easeOut" as const }}
              onMouseEnter={() => setActiveCategory(group.category)}
              onMouseLeave={() => setActiveCategory(null)}
              className={`p-6 rounded-xl border transition-all duration-300 group flex flex-col justify-between ${
                isSelected
                  ? "border-[#38BDF8]/40 bg-[#0F0F14] shadow-[0_0_20px_-5px_rgba(56,189,248,0.1)]"
                  : "border-white/[0.08] bg-[#0A0A0D] hover:border-white/[0.18]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.06] mb-5">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#F5F5F5] font-semibold group-hover:text-[#38BDF8] transition-colors">
                    {group.category}
                  </h3>
                  <span className="font-mono text-[10px] text-[#71717A]">
                    {group.items.length} tools
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 text-xs font-mono rounded-lg bg-white/[0.03] border border-white/[0.08] text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#38BDF8]/40 hover:bg-[#38BDF8]/5 transition-all duration-150 cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
