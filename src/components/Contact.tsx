"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 6000);
    }, 1200);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-28 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08]">
      {/* Section Tag */}
      <div className="flex items-center gap-2 mb-8">
        <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">[ 09 ]</span>
        <span className="font-mono text-xs uppercase tracking-widest text-[#71717A]">Get In Touch</span>
      </div>

      {/* Large Editorial Headline */}
      <div className="max-w-4xl mb-16">
        <h2 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F5F5F5] uppercase leading-[0.95]">
          Let&apos;s Build <br />
          <span className="text-[#38BDF8]">Something Useful.</span>
        </h2>
        <p className="mt-6 text-base sm:text-lg text-[#A1A1AA] max-w-xl leading-relaxed">
          Open to software development opportunities, technical collaborations, and interesting problems worth solving.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Direct Contact Info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-6 text-sm text-[#A1A1AA]">
            <div>
              <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest block mb-1">
                Direct Email
              </span>
              <a
                href="mailto:rahulpoona58@gmail.com"
                className="font-mono text-base text-[#F5F5F5] hover:text-[#38BDF8] transition-colors"
              >
                rahulpoona58@gmail.com
              </a>
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest block mb-1">
                Location
              </span>
              <p className="font-mono text-sm text-[#F5F5F5]">
                Vadodara, Gujarat, India
              </p>
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest block mb-1">
                Profiles
              </span>
              <div className="flex items-center gap-4 pt-1 font-mono text-xs">
                <a
                  href="https://github.com/rahulpoona58-del"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F5F5F5] hover:text-[#38BDF8] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={13} />
                </a>
                <span className="text-white/20">•</span>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F5F5F5] hover:text-[#38BDF8] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-xl border border-white/[0.08] bg-[#0A0A0D]">
            <span className="font-mono text-[11px] text-[#A1A1AA] leading-relaxed block">
              💡 Looking for full-time graduate software engineering, full stack, or data roles starting in 2027, as well as internships.
            </span>
          </div>
        </div>

        {/* Right Column: Sleek Editorial Contact Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-2xl border border-white/[0.08] bg-[#0A0A0D] space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="name" className="font-mono text-xs text-[#A1A1AA]">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Jane Doe"
                  className="w-full px-4 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-sm text-[#F5F5F5] placeholder-white/20 focus:border-[#38BDF8]/60 focus:bg-[#38BDF8]/5 outline-none transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="font-mono text-xs text-[#A1A1AA]">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="jane@company.com"
                  className="w-full px-4 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-sm text-[#F5F5F5] placeholder-white/20 focus:border-[#38BDF8]/60 focus:bg-[#38BDF8]/5 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="subject" className="font-mono text-xs text-[#A1A1AA]">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Software Engineering Collaboration"
                className="w-full px-4 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-sm text-[#F5F5F5] placeholder-white/20 focus:border-[#38BDF8]/60 focus:bg-[#38BDF8]/5 outline-none transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="font-mono text-xs text-[#A1A1AA]">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Share project scope, role details, or say hello..."
                className="w-full px-4 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-sm text-[#F5F5F5] placeholder-white/20 focus:border-[#38BDF8]/60 focus:bg-[#38BDF8]/5 outline-none transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-lg bg-[#F5F5F5] text-[#050505] font-mono text-xs uppercase tracking-wider font-bold hover:bg-white transition-all disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? "Transmitting..." : "Send Message"}
            </button>

            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 font-mono text-xs flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={14} />
                  <span>Message dispatched successfully.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
}
