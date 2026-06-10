"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, GraduationCap, School } from "lucide-react";

interface TimelineItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  gradeLabel: string;
  gradeValue: string;
  icon: React.ReactNode;
}

export default function Education() {
  const educationData: TimelineItem[] = [
    {
      degree: "B.Tech in Computer Science Engineering (Big Data Analytics)",
      institution: "Parul Institute of Engineering & Technology",
      location: "Vadodara, Gujarat",
      duration: "Aug 2023 – Jun 2027",
      gradeLabel: "CGPA",
      gradeValue: "7.16/10",
      icon: <GraduationCap size={20} className="text-accent-blue" />,
    },
    {
      degree: "Higher Secondary (Class XII - Science)",
      institution: "The Imperial Science School",
      location: "Rajkot, Gujarat",
      duration: "2021 – 2023",
      gradeLabel: "Percentage",
      gradeValue: "60.33%",
      icon: <School size={20} className="text-accent-cyan" />,
    },
    {
      degree: "Secondary Education (Class X)",
      institution: "The Imperial High School",
      location: "Rajkot, Gujarat",
      duration: "2019 – 2021",
      gradeLabel: "Percentage",
      gradeValue: "84.50%",
      icon: <School size={20} className="text-accent-blue" />,
    },
  ];

  const cardVariantsLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  const cardVariantsRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section id="education" className="py-24 px-6 lg:px-12 relative overflow-hidden bg-bg-dark">
      {/* Background glow overlay */}
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-glow-radial-cyan pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2"
          >
            Education <span className="bg-gradient-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent">Timeline</span>
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-blue to-accent-cyan mx-auto rounded-full" />
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical central timeline line */}
          <div className="absolute left-[30px] lg:left-1/2 top-0 bottom-0 w-[3px] bg-gradient-to-b from-accent-blue via-accent-cyan to-accent-blue -translate-x-1/2 shadow-[0_0_10px_rgba(0,194,255,0.4)]" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {educationData.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`flex flex-col lg:flex-row items-stretch w-full ${
                    isEven ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Left spacer on desktop */}
                  <div className="hidden lg:block w-1/2" />

                  {/* Central timeline node bubble */}
                  <div className="absolute left-[30px] lg:left-1/2 w-10 h-10 rounded-full bg-[#050B14] border-2 border-accent-cyan shadow-[0_0_15px_rgba(0,194,255,0.6)] flex items-center justify-center -translate-x-1/2 z-20">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan animate-pulse" />
                  </div>

                  {/* Content card container */}
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={isEven ? cardVariantsRight : cardVariantsLeft}
                    className="w-full lg:w-1/2 pl-[70px] lg:pl-0 lg:px-12"
                  >
                    <div className="glass-card p-6 relative group hover:border-accent-cyan/35 hover:shadow-glow-cyan-sm">
                      {/* Triangle accent pointing to line on desktop */}
                      <div
                        className={`hidden lg:block absolute top-6 w-0 h-0 border-y-8 border-y-transparent ${
                          isEven
                            ? "left-[-8px] border-r-8 border-r-white/10"
                            : "right-[-8px] border-l-8 border-l-white/10"
                        }`}
                      />

                      {/* Header with icon and duration */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-3 border-b border-white/5">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                            {item.icon}
                          </div>
                          <span className="flex items-center gap-1.5 text-xs text-accent-cyan font-semibold tracking-wider">
                            <Calendar size={13} />
                            {item.duration}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                          <MapPin size={13} />
                          <span>{item.location}</span>
                        </div>
                      </div>

                      {/* Degree Title */}
                      <h3 className="text-lg font-bold text-white mb-2 leading-snug group-hover:text-accent-cyan transition-colors">
                        {item.degree}
                      </h3>

                      {/* Institution Name */}
                      <p className="text-text-secondary text-sm font-medium mb-4">
                        {item.institution}
                      </p>

                      {/* Grade Info */}
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5">
                        <span className="text-xs text-text-secondary font-medium">{item.gradeLabel}:</span>
                        <span className="text-sm font-bold text-accent-cyan">{item.gradeValue}</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
