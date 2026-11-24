"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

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

interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  description: string;
  image: string;
  highlights: string[];
  techStack: string[];
  codeLink: string;
  liveLink?: string;
}

const featuredProjects: Project[] = [
  {
    id: "vendor-data-quality",
    number: "01",
    title: "Vendor Data Quality & Trust Analytics Platform",
    tagline: "Data Integrity & Verification Engine",
    category: "Backend & Data Analytics",
    description:
      "A vendor data quality platform covering completeness, validity, consistency, uniqueness, timeliness, and referential integrity with anomaly detection and trust scoring.",
    image: "/images/projects/vendor-data-quality.png",
    highlights: [
      "Built a vendor data quality platform covering completeness, validity, consistency, uniqueness, timeliness, and referential integrity.",
      "Implemented data cleaning, validation, anomaly detection, statistical analysis, reporting, and trust/risk analysis.",
      "Developed modular Flask backend architecture with structured SQL and PostgreSQL queries.",
      "Applied Scikit-learn and Pandas for automated quality profiling and predictive risk models.",
    ],
    techStack: ["Flask", "Python", "SQL", "Scikit-learn", "Pandas", "PostgreSQL"],
    codeLink: "https://github.com/rahulpoona58-del",
  },
  {
    id: "global-pandemic",
    number: "02",
    title: "Global Pandemic Intelligence System",
    tagline: "Public-Health Analytics & Predictive Forecasting",
    category: "Data Analytics & Predictive Modeling",
    description:
      "A public-health analytics platform for epidemiological monitoring, outbreak progression tracking, trend analysis, forecasting, and geographic insights.",
    image: "/images/projects/global-pandemic.png",
    highlights: [
      "Built a public-health analytics platform for epidemiological monitoring, trend analysis, forecasting, and geographic insights.",
      "Implemented REST APIs and data-processing workflows for ingestion, cleaning, validation, analytics, and forecasting.",
      "Engineered high-performance FastAPI endpoints with structured PostgreSQL data models.",
      "Utilized TensorFlow and Python analytical pipelines for predictive forecasting and epidemiological trends.",
    ],
    techStack: ["Python", "FastAPI", "TensorFlow", "PostgreSQL", "REST APIs"],
    codeLink: "https://github.com/rahulpoona58-del",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Smooth mouse tilt coordinates
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["3deg", "-3deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-3deg", "3deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="mb-14 last:mb-0"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative rounded-2xl border border-white/[0.08] bg-[#0A0A0D] p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:border-white/[0.18] shadow-2xl"
      >
        {/* Subtle Ambient Hover Glow */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#38BDF8]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Visual Column */}
          <div
            className={`lg:col-span-6 relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/[0.08] bg-[#050505] shadow-lg ${
              isEven ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 550px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Corner Tech Watermark */}
            <div className="absolute top-3 left-3 font-mono text-[10px] text-[#F5F5F5] bg-[#050505]/85 backdrop-blur-md px-2.5 py-1 rounded border border-white/[0.1]">
              PROJECT // {project.number}
            </div>

            <div className="absolute bottom-3 right-3 font-mono text-[10px] text-[#38BDF8] bg-[#050505]/90 backdrop-blur-md px-2.5 py-1 rounded border border-[#38BDF8]/20">
              VERIFIED RESUME PROJECT
            </div>
          </div>

          {/* Details Column */}
          <div
            className={`lg:col-span-6 flex flex-col justify-between space-y-6 ${
              isEven ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <div>
              {/* Category & Index Header */}
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] mb-4">
                <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-wider font-semibold">
                  {project.category}
                </span>
                <span className="font-mono text-xs text-[#71717A]">
                  {project.number} / 02
                </span>
              </div>

              {/* Title & Tagline */}
              <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5] group-hover:text-white transition-colors">
                {project.title}
              </h3>
              <p className="font-mono text-xs sm:text-sm text-[#A1A1AA] mt-1">
                {project.tagline}
              </p>

              {/* Narrative Summary */}
              <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Technical Highlights */}
            <div className="space-y-2.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#71717A] block">
                Key Contributions &amp; Implementation:
              </span>
              <ul className="space-y-2">
                {project.highlights.map((item, hIdx) => (
                  <li
                    key={hIdx}
                    className="flex items-start gap-2.5 text-xs text-[#A1A1AA] leading-relaxed"
                  >
                    <span className="text-[#38BDF8] font-mono text-xs mt-0.5">&gt;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Chips */}
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#71717A] block mb-2">
                Technologies:
              </span>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-mono rounded bg-white/[0.03] border border-white/[0.08] text-[#F5F5F5] hover:border-[#38BDF8]/40 hover:text-[#38BDF8] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links Strip */}
            <div className="pt-4 border-t border-white/[0.06] flex items-center gap-4">
              <a
                href={project.codeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/[0.12] bg-white/[0.03] text-[#F5F5F5] font-mono text-xs hover:border-[#38BDF8]/40 hover:bg-[#38BDF8]/5 hover:text-[#38BDF8] transition-all"
              >
                <GithubIcon size={14} />
                <span>Source Code</span>
                <ArrowUpRight size={13} />
              </a>

              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#38BDF8] text-[#050505] font-mono text-xs font-semibold hover:bg-white transition-all shadow-[0_0_15px_rgba(56,189,248,0.2)]"
                >
                  <span>Live Preview</span>
                  <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-24 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08] scroll-mt-24">
      {/* Section Tag */}
      <div className="flex items-center gap-2 mb-7">
        <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">[ 02 ]</span>
        <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">Selected Work</span>
      </div>

      {/* Main Headline */}
      <div className="max-w-2xl mb-12">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F5F5]">
          Projects
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
          Production-grade applications and data platforms built with Python, Flask, FastAPI, PostgreSQL, and machine learning models.
        </p>
      </div>

      {/* Featured Projects List */}
      <div>
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
