"use client";

import { motion } from "framer-motion";
import { Trophy, Code2, Cpu, Sparkles } from "lucide-react";

interface Achievement {
  title: string;
  description: string;
  metric: string;
  icon: React.ReactNode;
}

export default function Achievements() {
  const achievementsData: Achievement[] = [
    {
      title: "DSA Milestone",
      metric: "250+ Solved",
      description: "Successfully solved over 250 data structures and algorithms problems on platforms like LeetCode and GeeksforGeeks.",
      icon: <Code2 size={24} className="text-accent-blue" />,
    },
    {
      title: "Hackathon Competitor",
      metric: "Active Participant",
      description: "Engaged in building innovative prototypes under pressure, collaborating with peers to tackle real-world problem statements.",
      icon: <Sparkles size={24} className="text-accent-cyan" />,
    },
    {
      title: "Coding Contests",
      metric: "Top Percentile",
      description: "Secured competitive rankings in regular institutional and global programming contests, testing speed and accuracy.",
      icon: <Trophy size={24} className="text-accent-blue" />,
    },
    {
      title: "AI/ML Seminars",
      metric: "Workshop Completed",
      description: "Participated in hands-on workshops studying neural networks, computer vision, and modern NLP applications.",
      icon: <Cpu size={24} className="text-accent-cyan" />,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
  };

  return (
    <section id="achievements" className="py-24 px-6 lg:px-12 relative overflow-hidden bg-bg-dark">
      {/* Background glow shadow */}
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-glow-radial-cyan pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2"
          >
            Key <span className="bg-gradient-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent">Achievements</span>
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-blue to-accent-cyan mx-auto rounded-full" />
        </div>

        {/* 4-Card Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {achievementsData.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-card p-6 flex flex-col justify-between h-full group hover:shadow-glow-blue-sm hover:border-accent-blue/25"
            >
              {/* Top Row: Icon & Trophy Accent */}
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-full bg-white/5 group-hover:bg-white/10 transition-all duration-300 group-hover:scale-110">
                  {item.icon}
                </div>
                <Trophy size={14} className="text-white/20 group-hover:text-accent-cyan transition-colors" />
              </div>

              {/* Metric Card Headline */}
              <div className="mb-2">
                <span className="text-xs font-semibold text-accent-cyan/70 tracking-widest block mb-1">
                  {item.title}
                </span>
                <span className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {item.metric}
                </span>
              </div>

              {/* Description Detail */}
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed mt-3">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
