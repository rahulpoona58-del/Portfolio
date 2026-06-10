"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageSquare, Code2, Award, Briefcase, Trophy } from "lucide-react";
import Image from "next/image";
import Counter from "./Counter";

export default function Hero() {
  const stats = [
    {
      icon: <Code2 className="text-accent-blue" size={24} />,
      value: 250,
      suffix: "+",
      label: "DSA Problems Solved",
    },
    {
      icon: <Briefcase className="text-accent-cyan" size={24} />,
      value: 5,
      suffix: "+",
      label: "Major Projects",
    },
    {
      icon: <Award className="text-accent-blue" size={24} />,
      value: 10,
      suffix: "+",
      label: "Certifications",
    },
    {
      icon: <Trophy className="text-accent-cyan" size={24} />,
      value: 2,
      suffix: "%",
      label: "Top Coding Achievement",
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex flex-col justify-center items-center pt-28 pb-16 px-6 lg:px-12 overflow-hidden"
    >
      {/* Background glowing blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-glow-radial pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-glow-radial-cyan pointer-events-none z-0" />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* Left Side Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col space-y-6 text-center lg:text-left items-center lg:items-start"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-wide text-accent-cyan hover:bg-white/10 transition-all duration-300">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
            Open to Opportunities
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            Hi, I&apos;m <span className="bg-gradient-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(33,150,243,0.3)]">Rahul Poona</span>
          </h1>

          {/* Subtitle */}
          <h2 className="text-xl sm:text-2xl font-semibold text-accent-cyan tracking-wide">
            AI & Data Analytics Developer
          </h2>

          {/* Description */}
          <p className="text-text-secondary text-base sm:text-lg max-w-lg leading-relaxed">
            Building AI-powered applications, data-driven dashboards, and scalable software solutions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan text-white font-semibold text-sm hover:shadow-glow-blue transition-all duration-300 hover:scale-105"
            >
              View Projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:border-accent-cyan/30 text-white font-semibold text-sm hover:bg-white/10 hover:shadow-glow-cyan-sm transition-all duration-300 hover:scale-105"
            >
              Contact Me
              <MessageSquare size={16} />
            </a>
          </div>
        </motion.div>

        {/* Right Side Image & Stats */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-5 flex flex-col items-center justify-center space-y-10"
        >
          {/* Avatar Container */}
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 animate-float">
            {/* Glowing ring borders */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-accent-cyan/40 animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-2 rounded-full border border-accent-blue/50 animate-pulse-glow" />
            
            <div className="absolute inset-3 rounded-full overflow-hidden border-2 border-white/10 bg-bg-dark">
              <Image
                src="/profile.png"
                alt="Rahul Poona Avatar"
                fill
                priority
                sizes="(max-width: 768px) 192px, 224px"
                className="object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 w-full max-w-md">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="glass-card flex flex-col items-center justify-center p-5 text-center group"
              >
                <div className="p-3 rounded-full bg-white/5 mb-3 group-hover:bg-white/10 group-hover:scale-110 transition-all duration-300">
                  {stat.icon}
                </div>
                <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-[11px] sm:text-xs text-text-secondary mt-1 font-medium max-w-[120px]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
