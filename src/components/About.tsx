"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  const [imgSrc, setImgSrc] = useState("/images/rahul-profile.jpg");

  const focusAreas = [
    {
      index: "01",
      title: "Software Engineering",
      desc: "Architecting clean, reliable backends, typed APIs, and scalable modular codebases.",
    },
    {
      index: "02",
      title: "Data & Analytics",
      desc: "Transforming raw data streams into actionable pipelines, statistical summaries, and dashboards.",
    },
    {
      index: "03",
      title: "Artificial Intelligence",
      desc: "Implementing computer vision, deep learning models, and intelligent automated workflows.",
    },
    {
      index: "04",
      title: "Full-Stack Systems",
      desc: "Bridging performant client interfaces with robust server architectures and distributed databases.",
    },
  ];

  return (
    <section id="about" className="py-28 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08]">
      {/* Section Tag */}
      <div className="flex items-center gap-2 mb-8">
        <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">[ 01 ]</span>
        <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">About Me</span>
      </div>

      {/* Editorial Statement */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="font-heading text-2xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F5F5F5] leading-tight max-w-4xl"
      >
        I&apos;m a final-year Computer Science student interested in building practical software at the intersection of engineering, data, and AI.
      </motion.h2>

      {/* Two Column Layout */}
      <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Personal Narrative & Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-6 space-y-8"
        >
          {/* Rectangular Editorial Portrait */}
          <div className="relative w-full max-w-md aspect-[4/3] rounded-xl overflow-hidden border border-white/[0.1] bg-[#0A0A0D] group">
            <Image
              src={imgSrc}
              alt="Rahul Poona — Software Developer"
              fill
              sizes="(max-width: 768px) 100vw, 450px"
              className="object-cover grayscale contrast-110 brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              onError={() => setImgSrc("/profile.png")}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
            
            {/* Technical Label Tag */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#050505]/85 backdrop-blur-md border border-white/[0.08]">
              <span className="font-mono text-[10px] text-[#F5F5F5] uppercase tracking-wider font-semibold">
                Rahul Poona
              </span>
              <span className="font-mono text-[10px] text-[#A1A1AA] uppercase tracking-wider">
                Software Developer
              </span>
            </div>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            <p>
              Currently completing my B.Tech in Computer Science Engineering with a specialization in Big Data Analytics at Parul Institute of Engineering & Technology, Parul University.
            </p>
            <p>
              My approach centers around foundational engineering: writing maintainable code, designing scalable backend logic, and extracting signal from complex datasets. Whether crafting computer vision models for real-time detection or building responsive web interfaces, I prioritize clarity, performance, and real-world utility.
            </p>
          </div>
        </motion.div>

        {/* Right Column: Currently Focused On */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-6 flex flex-col justify-between"
        >
          <div className="mb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">
              Currently Focused On
            </span>
          </div>

          <div className="divide-y divide-white/[0.08]">
            {focusAreas.map((area) => (
              <div key={area.index} className="py-6 group">
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs text-[#38BDF8] pt-1">
                    {area.index}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-heading text-lg sm:text-xl font-semibold text-[#F5F5F5] group-hover:text-[#38BDF8] transition-colors">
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
    </section>
  );
}
