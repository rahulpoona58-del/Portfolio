"use client";

import { motion } from "framer-motion";
import { Award, Cloud, Database, Cpu, ExternalLink, BarChart3 } from "lucide-react";

interface Certificate {
  title: string;
  issuer: string;
  icon: React.ReactNode;
  link: string;
}

export default function Certifications() {
  const certificationsData: Certificate[] = [
    {
      title: "Oracle Cloud Infrastructure Data Science Professional",
      issuer: "Oracle",
      icon: <Cloud size={22} className="text-accent-blue" />,
      link: "https://oracle.com",
    },
    {
      title: "Oracle Data Platform Foundations Associate",
      issuer: "Oracle",
      icon: <Database size={22} className="text-accent-cyan" />,
      link: "https://oracle.com",
    },
    {
      title: "Deloitte Data Analytics Job Simulation",
      issuer: "Deloitte",
      icon: <BarChart3 size={22} className="text-accent-blue" />,
      link: "https://deloitte.com",
    },
    {
      title: "IBM Artificial Intelligence Fundamentals",
      issuer: "IBM",
      icon: <Cpu size={22} className="text-accent-cyan" />,
      link: "https://ibm.com",
    },
    {
      title: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services (AWS)",
      icon: <Cloud size={22} className="text-accent-blue" />,
      link: "https://aws.amazon.com",
    },
    {
      title: "Google Data Analytics Professional",
      issuer: "Google",
      icon: <Award size={22} className="text-accent-cyan" />,
      link: "https://grow.google",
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
    <section id="certifications" className="py-24 px-6 lg:px-12 relative overflow-hidden bg-bg-dark">
      {/* Background glow shadow */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full bg-glow-radial pointer-events-none z-0" />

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
            Licenses & <span className="bg-gradient-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent">Certifications</span>
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-blue to-accent-cyan mx-auto rounded-full" />
        </div>

        {/* Responsive Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-card p-6 flex flex-col justify-between h-full group hover:shadow-glow-cyan-sm hover:border-accent-cyan/25"
            >
              {/* Category Icon & Issuer */}
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                  {cert.icon}
                </div>
                <span className="text-xs font-semibold text-accent-cyan/70 tracking-wider">
                  {cert.issuer}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-sm sm:text-base font-bold text-white mb-6 leading-snug group-hover:text-accent-cyan transition-colors min-h-[48px] flex items-center">
                {cert.title}
              </h3>

              {/* Action Button */}
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-white/5 border border-white/8 hover:border-accent-blue/30 text-white font-semibold text-xs transition-all duration-300 hover:bg-white/10 hover:shadow-glow-blue-sm group-hover:scale-[1.02]"
              >
                View Certificate
                <ExternalLink size={12} />
              </a>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
