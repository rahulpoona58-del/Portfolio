"use client";

import { motion } from "framer-motion";

interface Step {
  num: string;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    num: "01",
    title: "UNDERSTAND",
    description: "Understand the problem, users, requirements, and available data.",
  },
  {
    num: "02",
    title: "DESIGN",
    description: "Plan the architecture, data flow, interface, and technical approach.",
  },
  {
    num: "03",
    title: "BUILD",
    description: "Develop modular backend, API, data processing, and machine learning components.",
  },
  {
    num: "04",
    title: "TEST",
    description: "Test functionality, edge cases, data quality, and system behavior.",
  },
  {
    num: "05",
    title: "DEPLOY",
    description: "Prepare the project for reliable local or production deployment.",
  },
  {
    num: "06",
    title: "IMPROVE",
    description: "Review results, fix issues, and continuously improve the system.",
  },
];

export default function BuildProcess() {
  return (
    <section id="process" className="py-20 sm:py-24 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08] scroll-mt-24">
      {/* Section Tag */}
      <div className="flex items-center gap-2 mb-7">
        <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">[ 04 ]</span>
        <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">Engineering Approach</span>
      </div>

      {/* Main Headline */}
      <div className="max-w-2xl mb-12">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F5F5]">
          How I Build
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
          A disciplined, structured methodology for taking projects from problem definition to functional, reliable software.
        </p>
      </div>

      {/* Connected Engineering Sequence */}
      <div className="relative border-l border-white/[0.08] ml-3 sm:ml-4 pl-6 sm:pl-10 space-y-7 sm:space-y-8">
        {steps.map((step, idx) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: idx * 0.06, ease: "easeOut" as const }}
            className="relative group"
          >
            {/* Step Node Marker */}
            <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full border border-white/20 bg-[#050505] flex items-center justify-center group-hover:border-[#38BDF8] group-hover:shadow-[0_0_10px_rgba(56,189,248,0.5)] transition-all">
              <span className="w-1.5 h-1.5 rounded-full bg-[#71717A] group-hover:bg-[#38BDF8] transition-colors" />
            </div>

            {/* Step Content Card */}
            <div className="p-5 sm:p-6 rounded-2xl border border-white/[0.08] bg-[#0A0A0D] group-hover:border-white/[0.18] transition-all">
              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono text-xs font-bold text-[#38BDF8]">
                  {step.num}
                </span>
                <h3 className="font-heading text-lg sm:text-xl font-bold tracking-tight text-[#F5F5F5]">
                  {step.title}
                </h3>
              </div>

              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
