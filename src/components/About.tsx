"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Cpu, GraduationCap, Flame, Sparkles } from "lucide-react";

export default function About() {
  const whatIDo = [
    "Build full-stack web applications using React and Node.js.",
    "Develop AI-powered systems using Python and TensorFlow.",
    "Create interactive data dashboards with Power BI.",
    "Build scalable backend APIs using FastAPI.",
  ];

  const keyInterests = [
    "Software Development",
    "Full Stack Development",
    "Artificial Intelligence",
    "Data Analytics",
    "Problem Solving",
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section id="about" className="py-24 px-6 lg:px-12 relative overflow-hidden bg-bg-dark">
      {/* Background glow beam */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-glow-radial pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Title */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            About <span className="bg-gradient-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-blue to-accent-cyan mx-auto rounded-full" />
        </motion.div>

        {/* Two-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Summary & What I Do */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Professional Summary */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="glass-card p-6 sm:p-8"
            >
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Sparkles className="text-accent-cyan" size={20} />
                Professional Summary
              </h3>
              <p className="text-text-secondary leading-relaxed text-sm sm:text-base">
                Final-year Computer Science Engineering student specializing in Big Data Analytics. 
                Passionate about AI-powered applications, scalable software engineering, and transforming 
                complex data into actionable insights.
              </p>
            </motion.div>

            {/* What I Do */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="glass-card p-6 sm:p-8"
            >
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Cpu className="text-accent-blue" size={20} />
                What I Do
              </h3>
              <ul className="space-y-4">
                {whatIDo.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-text-secondary text-sm sm:text-base">
                    <CheckCircle2 className="text-accent-cyan shrink-0 mt-1" size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Right Side: Key Interests & Quick Academics */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Key Interests Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="glass-card p-6 sm:p-8"
            >
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Flame className="text-accent-cyan animate-pulse" size={20} />
                Key Interests
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {keyInterests.map((interest, index) => (
                  <motion.span
                    key={index}
                    whileHover={{ scale: 1.05, boxShadow: "0 0 12px rgba(0, 194, 255, 0.25)" }}
                    className="px-4 py-2 text-xs font-semibold rounded-full bg-white/5 border border-white/8 text-accent-cyan cursor-default transition-colors duration-200 hover:border-accent-cyan/40"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Academics Stats */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="glass-card p-6 sm:p-8"
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <GraduationCap className="text-accent-blue" size={20} />
                Quick Academics
              </h3>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">Status</span>
                  <span className="text-sm sm:text-base font-bold text-white mt-1">Final Year</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">CGPA</span>
                  <span className="text-sm sm:text-base font-bold text-accent-cyan mt-1">7.16 / 10</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">Graduation</span>
                  <span className="text-sm sm:text-base font-bold text-white mt-1">2027</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
