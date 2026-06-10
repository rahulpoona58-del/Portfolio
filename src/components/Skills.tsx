"use client";

import { motion } from "framer-motion";
import { Terminal, Layout, Server, Database, BarChart3, Settings } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Terminal className="text-accent-blue" size={22} />,
      skills: ["Python", "Java", "JavaScript", "C", "SQL"],
    },
    {
      title: "Frontend Development",
      icon: <Layout className="text-accent-cyan" size={22} />,
      skills: ["HTML", "CSS", "React.js", "Tailwind CSS"],
    },
    {
      title: "Backend Development",
      icon: <Server className="text-accent-blue" size={22} />,
      skills: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
    },
    {
      title: "Databases & Storage",
      icon: <Database className="text-accent-cyan" size={22} />,
      skills: ["MySQL", "PostgreSQL", "MongoDB"],
    },
    {
      title: "Data Analytics & Viz",
      icon: <BarChart3 className="text-accent-blue" size={22} />,
      skills: ["Power BI", "Excel", "DAX", "Power Query", "Pandas", "NumPy"],
    },
    {
      title: "Tools & Platforms",
      icon: <Settings className="text-accent-cyan" size={22} />,
      skills: ["Git", "GitHub", "Docker", "AWS", "VS Code", "Postman"],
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
    <section id="skills" className="py-24 px-6 lg:px-12 relative overflow-hidden bg-bg-dark">
      {/* Background radial glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-glow-radial-cyan pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3"
          >
            Technical <span className="bg-gradient-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent">Skills</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-text-secondary text-sm sm:text-base max-w-xl mx-auto"
          >
            A comprehensive toolkit spanning software development, data analytics, and cloud technologies.
          </motion.p>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-blue to-accent-cyan mx-auto rounded-full mt-4" />
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-card p-6 flex flex-col h-full group"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                <div className="p-2.5 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors duration-300">
                  {category.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-wide">
                  {category.title}
                </h3>
              </div>

              {/* Skills Pills */}
              <div className="flex flex-wrap gap-2.5 mt-auto">
                {category.skills.map((skill, sIdx) => (
                  <motion.span
                    key={sIdx}
                    whileHover={{
                      scale: 1.06,
                      boxShadow: "0 0 10px rgba(33, 150, 243, 0.35)",
                    }}
                    className="px-3 py-1.5 text-xs font-semibold rounded-full bg-white/5 border border-white/8 text-white transition-all cursor-default hover:border-accent-blue/30"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
