"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowUpRight } from "lucide-react";

interface Certificate {
  index: string;
  title: string;
  issuer: string;
  category: string;
  session: string;
  score: string;
  verificationUrl: string;
}

const verifiedCertifications: Certificate[] = [
  {
    index: "01",
    title: "Computer Networks and Internet Protocol",
    issuer: "NPTEL",
    category: "Systems & Networking",
    session: "Jan — Apr 2025",
    score: "Score: 55%",
    verificationUrl: "/certificates/nptel-computer-networks.pdf",
  },
  {
    index: "02",
    title: "Introduction to Internet of Things",
    issuer: "NPTEL",
    category: "Connected Systems & Telemetry",
    session: "Jul — Oct 2024",
    score: "Score: 71% (Elite)",
    verificationUrl: "/certificates/nptel-iot.pdf",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-24 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08] scroll-mt-24">
      {/* Section Tag */}
      <div className="flex items-center gap-2 mb-7">
        <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">[ 06 ]</span>
        <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">Credentials</span>
      </div>

      {/* Main Headline */}
      <div className="max-w-2xl mb-12">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
          Certifications
        </h2>
        <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
          Completed national curriculum technical certifications through NPTEL.
        </p>
      </div>

      {/* Verified Certification Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {verifiedCertifications.map((cert, index) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" as const }}
            className="p-6 rounded-2xl border border-white/[0.08] bg-[#0A0A0D] flex flex-col justify-between hover:border-white/[0.18] transition-all group"
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] mb-4">
                <span className="font-mono text-xs text-[#38BDF8] font-semibold">
                  {cert.index}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-[11px] font-mono">
                  <CheckCircle2 size={12} />
                  <span>Verified NPTEL</span>
                </span>
              </div>

              <div className="space-y-1 mb-6">
                <span className="font-mono text-xs text-[#71717A] uppercase tracking-wider block">
                  Issuer: {cert.issuer}
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F5F5F5] group-hover:text-[#38BDF8] transition-colors">
                  {cert.title}
                </h3>
                <span className="font-mono text-xs text-[#A1A1AA] block pt-1">
                  Domain: {cert.category}
                </span>

                {/* Score & Session Metadata */}
                <div className="pt-3 flex flex-wrap items-center gap-2.5 font-mono text-xs">
                  <span className="px-2.5 py-1 rounded bg-white/[0.04] border border-white/[0.08] text-[#F5F5F5]">
                    {cert.score}
                  </span>
                  <span className="text-[#71717A]">
                    {cert.session}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
              <a
                href={cert.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-[#F5F5F5] hover:text-[#38BDF8] transition-colors"
              >
                <span>View Certificate</span>
                <ArrowUpRight size={13} />
              </a>

              <span className="font-mono text-[10px] text-[#71717A] border border-white/[0.06] px-2 py-0.5 rounded">
                Official PDF
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
