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
  statusNote: string;
  liveLink?: string;
}

const featuredProjects: Project[] = [
  {
    id: "vendor-data-quality",
    number: "01",
    title: "Vendor Data Quality & Trust Analytics Platform",
    tagline: "Automated Data Validation & Risk Assessment Engine",
    category: "Backend & Data Engineering",
    description:
      "Enterprise procurement workflows often suffer from inconsistent supplier records, unverified tax identifiers, and duplicate profiles that introduce compliance and financial risks. This platform automates end-to-end data quality scoring across seven dimensions, flags compliance anomalies, and generates reliable vendor trust indices.",
    image: "/images/projects/vendor-data-quality.png",
    highlights: [
      "Engineered a 7-dimension Data Quality Scoring (DQS) engine evaluating completeness, validity, consistency, uniqueness, timeliness, accuracy, and referential integrity.",
      "Implemented automated regex verification pipelines for Indian GSTIN (15-character) and PAN (10-character) enterprise identifiers with format checksums.",
      "Developed anomaly and duplicate detection models using Scikit-learn and Pandas to isolate pricing outliers, suspicious transactions, and fragmented vendor records.",
      "Designed a modular Flask backend paired with structured relational schemas in PostgreSQL to handle batch ingestion, automated profiling runs, and REST API delivery.",
    ],
    techStack: ["Python", "Flask", "PostgreSQL", "Scikit-learn", "Pandas", "NumPy", "REST APIs"],
    codeLink: "https://github.com/rahulpoona58-del/vendor-data",
    statusNote: "GitHub Repository",
  },
  {
    id: "global-pandemic",
    number: "02",
    title: "Global Pandemic Intelligence System",
    tagline: "Epidemiological Data Ingestion & Predictive Forecasting",
    category: "Data Analytics & Predictive Modeling",
    description:
      "Public health monitoring requires continuous tracking of epidemiological metrics across fragmented data sources to understand transmission dynamics and evaluate interventions. This system consolidates international health data through automated ingestion pipelines and provides multi-horizon infection forecasts using time-series neural networks.",
    image: "/images/projects/global-pandemic.png",
    highlights: [
      "Engineered automated data ingestion and ETL workflows pulling global metrics from WHO and OWID repositories, handling missing values, temporal deduplication, and schema normalization.",
      "Built high-performance asynchronous REST API services with FastAPI and Pydantic validation for low-latency spatio-temporal data queries.",
      "Developed time-series predictive models using TensorFlow and Python to forecast 7-day and 14-day infection trends, transmission velocity, and mortality patterns.",
      "Structured PostgreSQL relational database models optimized with composite indexes for multi-country comparisons and temporal aggregations.",
    ],
    techStack: ["Python", "FastAPI", "TensorFlow", "PostgreSQL", "Pandas", "NumPy", "REST APIs"],
    codeLink: "https://github.com/rahulpoona58-del/global-pandemic-intelligence-system",
    statusNote: "GitHub Repository",
  },
];

interface OtherProject {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  codeLink: string;
}

const otherProjects: OtherProject[] = [
  {
    id: "smart-traffic",
    title: "Smart Traffic Congestion Analytics",
    description: "A traffic analytics project focused on congestion monitoring and prediction.",
    techStack: ["Python", "Flask", "PostgreSQL", "LSTM", "OpenCV"],
    codeLink: "https://github.com/rahulpoona58-del/smart-traffic-congestion-analytics",
  },
  {
    id: "smart-emergency",
    title: "Smart Emergency Response Optimizer",
    description: "An emergency response planning project focused on routing and incident coordination.",
    techStack: ["FastAPI", "Python", "Next.js", "PostgreSQL", "Tailwind CSS"],
    codeLink: "https://github.com/rahulpoona58-del/Smart-Emergency-Response-Optimizer",
  },
  {
    id: "smart-pilgrimage",
    title: "Smart Pilgrimage Environmental Monitoring System",
    description: "An environmental monitoring and compliance project for pilgrimage routes.",
    techStack: ["FastAPI", "Python", "Next.js", "PostgreSQL", "Docker"],
    codeLink: "https://github.com/rahulpoona58-del/Smart-Pilgrimage-Environmental-Monitoring-System",
  },
  {
    id: "netflix-clone",
    title: "Netflix Landing Page Clone",
    description: "A responsive Netflix-inspired landing page built with HTML, CSS, and JavaScript.",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    codeLink: "https://github.com/rahulpoona58-del/Netflix_Clone",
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
            <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
              <a
                href={project.codeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/[0.12] bg-white/[0.03] text-[#F5F5F5] font-mono text-xs hover:border-[#38BDF8]/40 hover:bg-[#38BDF8]/5 hover:text-[#38BDF8] transition-all"
              >
                <GithubIcon size={14} />
                <span>View Repository</span>
                <ArrowUpRight size={13} />
              </a>

              <span className="font-mono text-[11px] text-[#71717A] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
                {project.statusNote}
              </span>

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
          Applied software projects and analytical systems developed with Python, Flask, FastAPI, PostgreSQL, and machine learning models.
        </p>
      </div>

      {/* Featured Projects List */}
      <div>
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {/* Compact Other Projects Section */}
      <div className="mt-16 sm:mt-20 pt-12 border-t border-white/[0.08]">
        <div className="max-w-2xl mb-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-wider">{"//"} Additional Repositories</span>
          </div>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            Other Projects
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
            Exploratory applications, routing optimization tools, monitoring systems, and frontend implementations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {otherProjects.map((p) => (
            <div
              key={p.id}
              className="p-5 sm:p-6 rounded-xl border border-white/[0.08] bg-[#0A0A0D] flex flex-col justify-between hover:border-white/[0.18] transition-all group"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] mb-3.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#71717A] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
                    Open Source
                  </span>
                  <a
                    href={p.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${p.title} repository on GitHub`}
                    className="p-1 rounded text-[#71717A] hover:text-[#38BDF8] hover:bg-white/[0.04] transition-colors"
                  >
                    <ArrowUpRight size={14} />
                  </a>
                </div>

                <h4 className="font-heading text-base sm:text-lg font-bold text-[#F5F5F5] group-hover:text-[#38BDF8] transition-colors">
                  {p.title}
                </h4>

                <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  {p.description}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-white/[0.06] flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {p.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[11px] font-mono rounded bg-white/[0.03] border border-white/[0.07] text-[#D4D4D8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={p.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#F5F5F5] hover:text-[#38BDF8] whitespace-nowrap transition-colors"
                >
                  <GithubIcon size={13} />
                  <span>Repo</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
