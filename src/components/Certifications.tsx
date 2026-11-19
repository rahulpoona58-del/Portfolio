"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface Certificate {
  title: string;
  issuer: string;
  category: string;
  link: string;
}

const certifications: Certificate[] = [
  {
    title: "Oracle Cloud Infrastructure Data Science Professional",
    issuer: "Oracle",
    category: "Cloud Data Science",
    link: "https://oracle.com",
  },
  {
    title: "Oracle Data Platform Foundations Associate",
    issuer: "Oracle",
    category: "Data Engineering",
    link: "https://oracle.com",
  },
  {
    title: "Deloitte Data Analytics Job Simulation",
    issuer: "Deloitte",
    category: "Analytics & Strategy",
    link: "https://deloitte.com",
  },
  {
    title: "IBM Artificial Intelligence Fundamentals",
    issuer: "IBM",
    category: "AI Fundamentals",
    link: "https://ibm.com",
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    category: "Cloud Infrastructure",
    link: "https://aws.amazon.com",
  },
  {
    title: "Google Data Analytics Professional",
    issuer: "Google",
    category: "Data Analysis",
    link: "https://grow.google",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08]">
      {/* Section Tag */}
      <div className="flex items-center gap-2 mb-8">
        <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">[ 06 ]</span>
        <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">Credentials</span>
      </div>

      {/* Main Headline */}
      <div className="max-w-2xl mb-14">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
          Certifications & Professional Credentials
        </h2>
        <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
          Verified technical certifications across cloud infrastructure, artificial intelligence, and analytics domains.
        </p>
      </div>

      {/* Clean Editorial List */}
      <div className="divide-y divide-white/[0.08]">
        {certifications.map((cert, index) => (
          <motion.a
            key={cert.title}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" as const }}
            className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group transition-colors hover:bg-white/[0.02] px-3 -mx-3 rounded-lg"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-xs text-[#71717A] w-6 shrink-0">
                0{index + 1}
              </span>
              <div>
                <h3 className="font-heading text-base sm:text-lg font-semibold text-[#F5F5F5] group-hover:text-[#38BDF8] transition-colors">
                  {cert.title}
                </h3>
                <span className="font-mono text-xs text-[#71717A]">
                  {cert.issuer} • {cert.category}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-[#A1A1AA] group-hover:text-[#F5F5F5] self-end sm:self-auto shrink-0">
              <span className="hidden sm:inline-block">Verify</span>
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
