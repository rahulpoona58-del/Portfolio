"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillCategories, SkillCategory, SkillItem } from "@/data/skills";

export default function TechStack() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [activeSkill, setActiveSkill] = useState<{ categoryId: string; name: string; description: string } | null>(null);

  const totalToolCount = skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0);

  const displayedCategories: SkillCategory[] =
    selectedFilter === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === selectedFilter);

  const handleSkillToggle = (categoryId: string, skill: SkillItem) => {
    if (activeSkill?.categoryId === categoryId && activeSkill?.name === skill.name) {
      setActiveSkill(null);
    } else {
      setActiveSkill({
        categoryId,
        name: skill.name,
        description: skill.description,
      });
    }
  };

  return (
    <section id="skills" className="py-20 sm:py-24 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08] scroll-mt-24">
      {/* Anchor alias for #stack */}
      <div id="stack" className="-mt-24 pt-24" />

      {/* Section Tag */}
      <div className="flex items-center gap-2 mb-7">
        <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">[ 03 ]</span>
        <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">Capabilities</span>
      </div>

      {/* Main Headline */}
      <div className="max-w-2xl mb-10">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F5F5]">
          Technical Skills &amp; Stack
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
          Verified programming languages, backend frameworks, analytical libraries, databases, and core computer science competencies.
        </p>
      </div>

      {/* Interactive Category Filter Pills */}
      <div className="flex flex-wrap gap-2 pb-6 border-b border-white/[0.08] mb-8" role="tablist" aria-label="Skill categories">
        <button
          role="tab"
          aria-selected={selectedFilter === "all"}
          onClick={() => {
            setSelectedFilter("all");
            setActiveSkill(null);
          }}
          className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
            selectedFilter === "all"
              ? "bg-[#F5F5F5] text-[#050505] font-semibold shadow-[0_0_15px_rgba(255,255,255,0.15)]"
              : "border border-white/[0.08] text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-white/20 bg-white/[0.02]"
          }`}
        >
          ALL ({totalToolCount})
        </button>

        {skillCategories.map((cat) => {
          const isActive = selectedFilter === cat.id;
          return (
            <button
              key={cat.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedFilter(cat.id);
                setActiveSkill(null);
              }}
              className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                isActive
                  ? "bg-[#38BDF8] text-[#050505] font-semibold shadow-[0_0_15px_rgba(56,189,248,0.25)]"
                  : "border border-white/[0.08] text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-white/20 bg-white/[0.02]"
              }`}
            >
              {cat.number} {cat.category.toUpperCase()} ({cat.skills.length})
            </button>
          );
        })}
      </div>

      {/* Dynamic Technical Matrix */}
      <div className="space-y-6">
        <AnimatePresence mode="popLayout">
          {displayedCategories.map((group, groupIdx) => {
            const hasActiveSkillInGroup = activeSkill?.categoryId === group.id;

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, delay: Math.min(groupIdx * 0.03, 0.2), ease: "easeOut" }}
                className="p-5 sm:p-6 rounded-2xl border border-white/[0.08] bg-[#0A0A0D] hover:border-white/[0.16] transition-all"
              >
                {/* Category Header Strip */}
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-white/[0.06] mb-5">
                  <div>
                    <h3 className="font-mono text-xs text-[#38BDF8] uppercase tracking-wider font-semibold">
                      {group.label}
                    </h3>
                    <p className="font-heading text-lg sm:text-xl font-bold text-[#F5F5F5] mt-0.5">
                      {group.category}
                    </p>
                  </div>

                  <p className="text-xs text-[#71717A] max-w-md sm:text-right">
                    {group.summary}
                  </p>
                </div>

                {/* Skill Chips Grid */}
                <div className="flex flex-wrap gap-2 sm:gap-2.5">
                  {group.skills.map((skill) => {
                    const isSelected =
                      activeSkill?.categoryId === group.id && activeSkill?.name === skill.name;

                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => handleSkillToggle(group.id, skill)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleSkillToggle(group.id, skill);
                          }
                        }}
                        aria-pressed={isSelected}
                        className={`group relative px-3.5 py-2 text-xs font-mono rounded-lg border transition-all text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                          isSelected
                            ? "border-[#38BDF8] bg-[#38BDF8]/10 text-[#38BDF8] shadow-[0_0_15px_rgba(56,189,248,0.15)]"
                            : "border-white/[0.08] bg-white/[0.02] text-[#E4E4E7] hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/5 hover:text-[#38BDF8]"
                        }`}
                      >
                        <span className="font-medium">{skill.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Contextual Description Drawer for selected skill */}
                <AnimatePresence>
                  {hasActiveSkillInGroup && activeSkill && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="mt-4 overflow-hidden"
                    >
                      <div className="p-3.5 rounded-xl border border-[#38BDF8]/25 bg-[#38BDF8]/5 flex items-start gap-3">
                        <span className="font-mono text-xs text-[#38BDF8] font-semibold whitespace-nowrap pt-0.5">
                          {activeSkill.name} {"//"}
                        </span>
                        <p className="text-xs font-mono text-[#F5F5F5] leading-relaxed">
                          &ldquo;{activeSkill.description}&rdquo;
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Helpful Hint */}
      <div className="mt-6 flex items-center justify-between text-[11px] font-mono text-[#71717A] px-1">
        <span>Click or tap any technology to inspect its role and focus</span>
        <span className="text-[#38BDF8]">07 Categories • Verified from Resume</span>
      </div>
    </section>
  );
}
