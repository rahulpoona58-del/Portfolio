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
  number: string;
  title: string;
  tagline: string;
  category: string;
  description: string;
  image: string;
  highlights: string[];
  techStack: string[];
  liveLink: string;
  codeLink: string;
}

const projects: Project[] = [
  {
    number: "01",
    title: "Lost and Found Child Detection System",
    tagline: "Facial Recognition & Tracking Platform",
    category: "Computer Vision • Deep Learning",
    description:
      "An AI-powered identification platform designed to assist authorities and families in locating missing individuals. Implements real-time facial recognition pipelines over video streams and image queries with low-latency matching against central databases.",
    image: "/project1.png",
    highlights: [
      "Real-Time Face Detection & Feature Extraction",
      "AI Recognition with High Accuracy Confidence",
      "Secure MongoDB Storage for Fast Queries",
      "High-Throughput FastAPI REST Backend",
    ],
    techStack: ["React.js", "Tailwind CSS", "FastAPI", "MongoDB", "OpenCV", "TensorFlow"],
    liveLink: "https://github.com/rahulpoona58-del",
    codeLink: "https://github.com/rahulpoona58-del",
  },
  {
    number: "02",
    title: "Smart Pilgrimage Environmental Monitoring System",
    tagline: "IoT Telemetry & Safety Intelligence Dashboard",
    category: "IoT Systems • Predictive Analytics",
    description:
      "A comprehensive telemetry management system built to monitor crowd safety and microclimate conditions across pilgrimage transit points. Ingests distributed sensor streams via MQTT and computes predictive safety indices.",
    image: "/project2.png",
    highlights: [
      "Real-Time Telemetry Ingestion via MQTT",
      "Predictive Microclimate & Crowd Analytics",
      "Interactive Multi-Metric Geospatial UI",
      "Reliable Event-Driven Node.js Architecture",
    ],
    techStack: ["React", "Node.js", "MQTT", "Python", "MongoDB", "Express"],
    liveLink: "https://github.com/rahulpoona58-del",
    codeLink: "https://github.com/rahulpoona58-del",
  },
  {
    number: "03",
    title: "Spotify Playlist Analyzer",
    tagline: "Audio Feature Extraction & Unsupervised ML",
    category: "Data Mining • Machine Learning",
    description:
      "An analytics application analyzing song dynamics and catalog coherence using Spotify Web API metrics. Applies unsupervised clustering to uncover sonic profiles, valence, and tempo patterns across custom user playlists.",
    image: "/project3.png",
    highlights: [
      "Deep Audio Feature Extraction from Spotify API",
      "Unsupervised Clustering for Mood Mapping",
      "Data Visualization with Dynamic Radar Plots",
      "Automated Track Recommendations Pipeline",
    ],
    techStack: ["React.js", "Tailwind CSS", "Python", "Spotify API", "Scikit-learn"],
    liveLink: "https://github.com/rahulpoona58-del",
    codeLink: "https://github.com/rahulpoona58-del",
  },
  {
    number: "04",
    title: "AI Resume Screening Platform",
    tagline: "NLP Document Parsing & ATS Scoring",
    category: "Natural Language Processing • Machine Learning",
    description:
      "A machine learning application that parses unstructured curriculum vitae documents, extracts semantic skill competencies, and scores candidates against role profiles using NLP vector similarity.",
    image: "/project4.png",
    highlights: [
      "Semantic Skill Extraction & Text Normalization",
      "Algorithmic Resume Match Scoring",
      "Automated Multi-Format Document Parsing",
      "Streamlined Applicant Tracking Workflow",
    ],
    techStack: ["React", "Node.js", "Python", "Spacy", "FastAPI", "Tailwind"],
    liveLink: "https://github.com/rahulpoona58-del",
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

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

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
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" as const }}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center py-12 ${
        index !== 0 ? "border-t border-white/[0.08]" : ""
      }`}
    >
      {/* Project Visual Container */}
      <div className={`lg:col-span-7 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0A0A0D] group transition-all duration-300 hover:border-white/20"
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, 650px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent pointer-events-none" />

          {/* Micro Project Index on Image */}
          <div className="absolute top-4 left-4 font-mono text-xs text-[#F5F5F5] bg-[#050505]/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/[0.1]">
            {project.number}
          </div>
        </motion.div>
      </div>

      {/* Project Metadata & Details */}
      <div className={`lg:col-span-5 space-y-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
        {/* Category Header */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-wider">
            {project.category}
          </span>
        </div>

        {/* Title */}
        <div className="space-y-1">
          <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            {project.title}
          </h3>
          <p className="font-mono text-xs text-[#A1A1AA] uppercase tracking-wider">
            {project.tagline}
          </p>
        </div>

        {/* Description */}
        <p className="text-sm text-[#A1A1AA] leading-relaxed">
          {project.description}
        </p>

        {/* Key Technical Highlights */}
        <div className="space-y-2 pt-1">
          <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest block">
            Key Architecture & Features
          </span>
          <ul className="space-y-1.5">
            {project.highlights.map((feat, fIdx) => (
              <li key={fIdx} className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                <span className="w-1 h-1 rounded-full bg-[#38BDF8]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack Chips */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.techStack.map((tech, tIdx) => (
            <span
              key={tIdx}
              className="px-2.5 py-1 text-[11px] font-mono rounded bg-white/[0.04] border border-white/[0.08] text-[#A1A1AA]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="flex items-center gap-4 pt-3">
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F5F5F5] hover:text-[#38BDF8] transition-colors"
          >
            <span>View Project</span>
            <ArrowUpRight size={14} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
          </a>

          <a
            href={project.codeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group/code inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
          >
            <GithubIcon size={14} />
            <span>Source</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="py-28 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08]">
      {/* Section Tag */}
      <div className="flex items-center justify-between mb-16">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">[ 02 ]</span>
          <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">Featured Work</span>
        </div>

        <span className="font-mono text-xs text-[#71717A]">
          4 Case Studies
        </span>
      </div>

      {/* Main Headline */}
      <div className="mb-14 max-w-2xl">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F5F5]">
          Selected Engineering Projects
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
          Production systems, deep learning models, and telemetry dashboards built for performance and real-world utility.
        </p>
      </div>

      {/* Projects Showcase List */}
      <div className="space-y-4">
        {projects.map((project, index) => (
          <ProjectCard key={project.number} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
