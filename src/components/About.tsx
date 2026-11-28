"use client";

import { motion } from "framer-motion";

export default function About() {
  const focusAreas = [
    {
      index: "01",
      title: "Software Development",
      desc: "Writing clean, maintainable code in Python, Java, JavaScript, TypeScript, and SQL to solve practical problems.",
    },
    {
      index: "02",
      title: "Backend & APIs",
      desc: "Engineering reliable REST APIs, microservices, and structured database architectures using Flask and FastAPI.",
    },
    {
      index: "03",
      title: "Data Analytics",
      desc: "Performing data cleaning, exploratory data analysis (EDA), statistical modeling, and visualization with Pandas and NumPy.",
    },
    {
      index: "04",
      title: "Machine Learning",
      desc: "Building predictive modeling pipelines and deep learning workflows using Scikit-learn and TensorFlow.",
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-24 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08] scroll-mt-24">
      {/* Section Tag */}
      <div className="flex items-center gap-2 mb-7">
        <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">[ 01 ]</span>
        <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">About</span>
      </div>

      {/* Editorial Headline Statement */}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="font-heading text-2xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F5F5F5] leading-tight max-w-4xl"
      >
        Building reliable data-driven systems, scalable backend architectures, and practical machine learning solutions.
      </motion.h2>

      {/* Two Column Layout: Narrative & Focus Areas */}
      <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Natural Student Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="space-y-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            <p>
              Currently pursuing my B.Tech in Computer Science Engineering at Parul University, Vadodara (2023 &ndash; 2027) with a current CGPA of 7.24 / 10.
            </p>
            <p>
              With a strong foundation in Python, Java, SQL, Flask, FastAPI, Pandas, NumPy, and Scikit-learn, I focus on engineering backend systems, automated data validation pipelines, and analytical tools that solve real-world problems.
            </p>
            <p>
              My engineering methodology prioritizes core computer science fundamentals: algorithmic problem solving (300+ problems solved across multiple platforms covering DSA and SQL), structured relational database schema design, clean RESTful APIs, and verifiable data quality workflows.
            </p>
          </div>
        </motion.div>

        {/* Right Column: Focus Areas */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-6 flex flex-col justify-between"
        >
          <div className="mb-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">
              Core Focus Areas
            </span>
          </div>

          <div className="divide-y divide-white/[0.08]">
            {focusAreas.map((area) => (
              <div key={area.index} className="py-4 sm:py-5 group">
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs text-[#38BDF8] pt-1 font-semibold">
                    {area.index}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-heading text-base sm:text-lg font-semibold text-[#F5F5F5] group-hover:text-[#38BDF8] transition-colors">
                      {area.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      {area.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Clean Factual Academic & Technical Statistics Strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, delay: 0.25, ease: "easeOut" }}
        className="mt-12 pt-8 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-6"
      >
        <div className="flex flex-col">
          <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest mb-1">
            Current CGPA
          </span>
          <span className="font-mono text-lg sm:text-xl font-bold text-[#F5F5F5]">
            7.24 <span className="text-xs text-[#71717A] font-normal font-mono">/ 10</span>
          </span>
        </div>

        <div className="flex flex-col">
          <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest mb-1">
            Class XII (CBSE)
          </span>
          <span className="font-mono text-sm sm:text-base font-bold text-[#F5F5F5] truncate">
            Savvy Int&apos;l School
          </span>
          <span className="font-mono text-[10px] text-[#71717A]">2022 &ndash; 2023</span>
        </div>

        <div className="flex flex-col">
          <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest mb-1">
            Problems Solved
          </span>
          <span className="font-mono text-lg sm:text-xl font-bold text-[#38BDF8]">
            300+
          </span>
          <span className="font-mono text-[10px] text-[#71717A]">DSA &amp; SQL</span>
        </div>

        <div className="flex flex-col">
          <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest mb-1">
            Graduation
          </span>
          <span className="font-mono text-lg sm:text-xl font-bold text-[#F5F5F5]">
            2027
          </span>
          <span className="font-mono text-[10px] text-[#71717A]">Parul University</span>
        </div>
      </motion.div>
    </section>
  );
}
