"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface Step {
  num: string;
  title: string;
  description: string;
  detail: string;
}

const steps: Step[] = [
  {
    num: "01",
    title: "UNDERSTAND",
    description: "Problem framing, data exploration, and requirements mapping.",
    detail: "Break down the core challenge, examine input datasets, identify constraints, and establish clear technical acceptance benchmarks before touching any code.",
  },
  {
    num: "02",
    title: "DESIGN",
    description: "Schema planning, API contracts, and modular architecture.",
    detail: "Map relational and document database schemas, design REST/MQTT endpoints, select appropriate neural models, and sketch reliable data pipelines.",
  },
  {
    num: "03",
    title: "BUILD",
    description: "Clean, typed implementation with separation of concerns.",
    detail: "Write maintainable, modular TypeScript and Python. Keep business logic separate from transport layers, with deterministic error handling and readable code.",
  },
  {
    num: "04",
    title: "TEST",
    description: "Edge-case validation, accuracy benchmarks, and data integrity.",
    detail: "Audit model confidence, stress-test API response times, verify schema validations, and ensure predictable behavior under real-world data distributions.",
  },
  {
    num: "05",
    title: "DEPLOY",
    description: "Containerization, cloud deployment, and telemetry logging.",
    detail: "Containerize services with Docker, set up cloud environments, configure environment variables, and ensure telemetry logs capture system health.",
  },
  {
    num: "06",
    title: "IMPROVE",
    description: "Monitoring, performance tuning, and iterative refinement.",
    detail: "Analyze runtime bottlenecks, optimize database query execution plans, refine model weights, and iteratively polish user feedback loops.",
  },
];

export default function BuildProcess() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section id="process" className="py-28 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08]">
      {/* Section Tag */}
      <div className="flex items-center gap-2 mb-8">
        <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">[ 04 ]</span>
        <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">Engineering Process</span>
      </div>

      {/* Main Headline */}
      <div className="max-w-2xl mb-16">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F5F5]">
          How I Build
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
          A disciplined, structured methodology for taking projects from raw problem statements to robust, production-ready software.
        </p>
      </div>

      {/* Process Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {steps.map((step, idx) => {
          const isCurrent = activeStep === idx;
          return (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: "easeOut" as const }}
              onClick={() => setActiveStep(idx)}
              onMouseEnter={() => setActiveStep(idx)}
              className={`p-6 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                isCurrent
                  ? "border-[#38BDF8]/40 bg-[#0F0F14] shadow-[0_0_20px_-5px_rgba(56,189,248,0.1)]"
                  : "border-white/[0.08] bg-[#0A0A0D] hover:border-white/[0.18]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`font-mono text-xs font-bold ${isCurrent ? "text-[#38BDF8]" : "text-[#71717A]"}`}>
                    {step.num}
                  </span>
                  <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest">
                    Phase {step.num}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-[#F5F5F5] tracking-tight mb-2">
                  {step.title}
                </h3>

                <p className="text-xs text-[#A1A1AA] leading-relaxed mb-4">
                  {step.description}
                </p>
              </div>

              <p className="font-mono text-[11px] text-[#71717A] border-t border-white/[0.06] pt-3 leading-relaxed">
                {step.detail}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
