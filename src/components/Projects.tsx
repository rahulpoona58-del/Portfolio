"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code, CheckCircle } from "lucide-react";
import Image from "next/image";

// Custom inline Github icon
const Github = ({ size = 16, className = "" }: { size?: number; className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface Project {
  title: string;
  description: string;
  image: string;
  features: string[];
  techStack: string[];
  liveLink: string;
  codeLink: string;
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: "Lost and Found Child Detection System",
      description: "AI-powered platform for identifying and tracking missing children using facial recognition technology. It allows authorities and parents to upload queries and scans feeds in real-time.",
      image: "/project1.png",
      features: ["Real-Time Face Detection", "AI Face Recognition", "Secure MongoDB Storage", "FastAPI Backend"],
      techStack: ["React.js", "Tailwind CSS", "FastAPI", "MongoDB", "OpenCV", "TensorFlow"],
      liveLink: "https://github.com",
      codeLink: "https://github.com",
    },
    {
      title: "Smart Pilgrimage Environmental Monitoring System",
      description: "IoT and AI-based environmental telemetry and crowd safety dashboard for pilgrimage management, tracking microclimate factors and predictive overcrowding metrics.",
      image: "/project2.png",
      features: ["Real-Time Sensor Telemetry", "Predictive Analytics", "Interactive Dashboards", "MQTT Messaging"],
      techStack: ["React", "Node.js", "MQTT", "Python", "MongoDB", "Express"],
      liveLink: "https://github.com",
      codeLink: "https://github.com",
    },
    {
      title: "Spotify Playlist Analyzer",
      description: "AI-powered music analytics and playlist insights platform. Extracts audio features from the Spotify API and groups songs using unsupervised machine learning clusters.",
      image: "/project3.png",
      features: ["Audio Feature Extraction", "Sentiment Mapping", "Dynamic Recommendations", "Custom Dashboard"],
      techStack: ["React.js", "Tailwind CSS", "Python", "Spotify API", "Scikit-learn"],
      liveLink: "https://github.com",
      codeLink: "https://github.com",
    },
    {
      title: "AI Resume Screening Platform",
      description: "Deep learning based resume parser and candidate ranking application using Natural Language Processing (NLP). Automatically parses uploads, scores candidates, and ranks match fit.",
      image: "/project4.png",
      features: ["Resume Scoring", "Automated PDF Parsing", "Candidate Matching", "ATS Optimization"],
      techStack: ["React", "Node.js", "Python", "Spacy", "FastAPI", "Tailwind"],
      liveLink: "https://github.com",
      codeLink: "https://github.com",
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
  };

  return (
    <section id="projects" className="py-24 px-6 lg:px-12 relative overflow-hidden bg-bg-dark">
      {/* Background glow blob */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-glow-radial pointer-events-none z-0" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3"
          >
            Featured <span className="bg-gradient-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent">Projects</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-text-secondary text-sm sm:text-base max-w-xl mx-auto"
          >
            Showcasing practical experience in AI, data analytics, and full-stack development.
          </motion.p>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-blue to-accent-cyan mx-auto rounded-full mt-4" />
        </div>

        {/* Project List */}
        <div className="flex flex-col space-y-16 lg:space-y-24">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-120px" }}
                variants={cardVariants}
                className={`flex flex-col ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-8 lg:gap-12 items-center bg-white/[0.02] border border-white/5 rounded-[20px] p-6 lg:p-8 hover:border-accent-cyan/25 hover:shadow-glow-cyan-sm transition-all duration-300 group`}
              >
                {/* Project Image */}
                <div className="w-full lg:w-1/2 relative aspect-video rounded-[15px] overflow-hidden border border-white/10 z-10 shrink-0">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/40 to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-300" />
                </div>

                {/* Project Details */}
                <div className="w-full lg:w-1/2 flex flex-col space-y-5">
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide group-hover:text-accent-cyan transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>

                  {/* Features List */}
                  <div>
                    <span className="text-xs font-semibold text-white/50 uppercase tracking-widest block mb-2.5">Key Highlights</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-text-secondary text-xs sm:text-sm">
                          <CheckCircle className="text-accent-blue shrink-0" size={14} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech stack pills */}
                  <div>
                    <span className="text-xs font-semibold text-white/50 uppercase tracking-widest block mb-2.5">Technologies Used</span>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 text-[11px] font-medium rounded bg-white/5 border border-white/5 text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-4 pt-3">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan text-white text-xs font-bold hover:shadow-glow-cyan transition-all hover:scale-105"
                    >
                      <ExternalLink size={14} />
                      View Live
                    </a>
                    <a
                      href={project.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-accent-blue/30 text-white text-xs font-bold hover:bg-white/10 hover:shadow-glow-blue-sm transition-all hover:scale-105"
                    >
                      <Github size={14} />
                      View Code
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
