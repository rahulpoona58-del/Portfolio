"use client";

import { motion } from "framer-motion";

interface EducationEntry {
  period: string;
  degree: string;
  institution: string;
  location: string;
  tag?: string;
  grade: string;
}

const educationList: EducationEntry[] = [
  {
    period: "2023 — 2027",
    degree: "B.Tech in Computer Science Engineering (Big Data Analytics)",
    institution: "Parul Institute of Engineering & Technology, Parul University",
    location: "Vadodara, Gujarat, India",
    tag: "Final Year",
    grade: "CGPA 7.16 / 10",
  },
  {
    period: "2021 — 2023",
    degree: "Higher Secondary (Class XII - Science Stream)",
    institution: "The Imperial Science School",
    location: "Rajkot, Gujarat, India",
    grade: "Score: 60.33%",
  },
  {
    period: "2019 — 2021",
    degree: "Secondary Education (Class X)",
    institution: "The Imperial High School",
    location: "Rajkot, Gujarat, India",
    grade: "Score: 84.50%",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-28 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08]">
      {/* Section Tag */}
      <div className="flex items-center gap-2 mb-8">
        <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">[ 05 ]</span>
        <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">Academic Foundation</span>
      </div>

      {/* Main Headline */}
      <div className="max-w-2xl mb-16">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F5F5]">
          Education
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
          Structured coursework in computer science theory, algorithms, big data architectures, and analytical computing.
        </p>
      </div>

      {/* Editorial Timeline (Typography and Spacing) */}
      <div className="divide-y divide-white/[0.08]">
        {educationList.map((item, index) => (
          <motion.div
            key={item.period}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" as const }}
            className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline group"
          >
            {/* Period */}
            <div className="md:col-span-3">
              <span className="font-mono text-sm font-semibold text-[#F5F5F5] group-hover:text-[#38BDF8] transition-colors">
                {item.period}
              </span>
              {item.tag && (
                <span className="block mt-1 font-mono text-[10px] text-[#38BDF8] uppercase tracking-wider">
                  {item.tag}
                </span>
              )}
            </div>

            {/* Degree & Institution */}
            <div className="md:col-span-6 space-y-1.5">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F5F5]">
                {item.degree}
              </h3>
              <p className="text-sm text-[#A1A1AA]">
                {item.institution}
              </p>
              <p className="font-mono text-xs text-[#71717A]">
                {item.location}
              </p>
            </div>

            {/* Grade Metadata */}
            <div className="md:col-span-3 md:text-right">
              <span className="inline-block font-mono text-xs text-[#F5F5F5] bg-white/[0.03] border border-white/[0.08] px-3 py-1 rounded-full">
                {item.grade}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
