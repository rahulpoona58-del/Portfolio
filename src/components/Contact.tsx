"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Copy, Mail, Phone, Send } from "lucide-react";

const GithubIcon = ({ size = 15 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 15 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const LeetCodeIcon = ({ size = 15 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.157l4.163-4.163A1.38 1.38 0 0 0 15.722.438 1.374 1.374 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isCopied, setIsCopied] = useState(false);
  const [isPrepared, setIsPrepared] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Format mailto URI for honest, reliable frontend dispatch
    const subject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name || "Colleague"}`
    );
    const body = encodeURIComponent(
      `Hi Rahul,\n\n${formData.message}\n\n---\nSender: ${formData.name}\nEmail: ${formData.email}`
    );

    const mailtoUrl = `mailto:rahulpoona58@gmail.com?subject=${subject}&body=${body}`;

    window.location.href = mailtoUrl;
    setIsPrepared(true);

    setTimeout(() => {
      setIsPrepared(false);
    }, 8000);
  };

  const handleCopyMessage = () => {
    const text = `Subject: ${formData.subject}\nFrom: ${formData.name} <${formData.email}>\n\n${formData.message}`;
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-20 sm:py-24 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08] scroll-mt-24">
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
          Open to software development opportunities, backend engineering roles, data analytics positions, and technical collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Direct Verified Contact Info from Resume */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-6 text-sm text-[#A1A1AA]">
            {/* Email */}
            <div>
              <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest block mb-1">
                Direct Email
              </span>
              <a
                href="mailto:rahulpoona58@gmail.com"
                className="font-mono text-base text-[#F5F5F5] hover:text-[#38BDF8] transition-colors inline-flex items-center gap-2"
              >
                <Mail size={16} className="text-[#38BDF8]" />
                <span>rahulpoona58@gmail.com</span>
              </a>
            </div>

            {/* Phone */}
            <div>
              <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest block mb-1">
                Phone
              </span>
              <a
                href="tel:+919081508243"
                className="font-mono text-base text-[#F5F5F5] hover:text-[#38BDF8] transition-colors inline-flex items-center gap-2"
              >
                <Phone size={16} className="text-[#38BDF8]" />
                <span>+91 9081508243</span>
              </a>
            </div>

            {/* Professional Profiles */}
            <div>
              <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest block mb-2">
                Professional Profiles
              </span>
              <div className="flex flex-col gap-2.5 font-mono text-xs">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/rahul-poona-438a24344/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#F5F5F5] hover:text-[#38BDF8] transition-colors group"
                >
                  <LinkedinIcon size={15} />
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight size={13} className="text-[#71717A] group-hover:text-[#38BDF8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/rahulpoona58-del"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#F5F5F5] hover:text-[#38BDF8] transition-colors group"
                >
                  <GithubIcon size={15} />
                  <span>GitHub Repositories</span>
                  <ArrowUpRight size={13} className="text-[#71717A] group-hover:text-[#38BDF8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>

                {/* LeetCode */}
                <a
                  href="https://leetcode.com/u/RahulPoona_08/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#F5F5F5] hover:text-[#38BDF8] transition-colors group"
                >
                  <LeetCodeIcon size={15} />
                  <span>LeetCode Profile (300+ Solved)</span>
                  <ArrowUpRight size={13} className="text-[#71717A] group-hover:text-[#38BDF8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </div>
            </div>

            {/* Location */}
            <div>
              <span className="font-mono text-[10px] uppercase text-[#71717A] tracking-widest block mb-1">
                Location
              </span>
              <p className="font-mono text-sm text-[#F5F5F5]">
                Vadodara, Gujarat, India
              </p>
            </div>
          </div>

          <div className="p-5 rounded-xl border border-white/[0.08] bg-[#0A0A0D]">
            <span className="font-mono text-[11px] text-[#A1A1AA] leading-relaxed block">
              Final-year B.Tech Computer Science Engineering student at Parul University, Vadodara (2023 &ndash; 2027). Open to software development, backend engineering, and data analytics opportunities.
            </span>
          </div>
        </div>

        {/* Right Column: Functional Client-Side Contact Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-8 rounded-2xl border border-white/[0.08] bg-[#0A0A0D] space-y-5 shadow-2xl"
          >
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
                  placeholder="jane@example.com"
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
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Software Engineering Inquiry"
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
                rows={4}
                required
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Share role specifications, collaboration proposals, or project details..."
                className="w-full px-4 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-sm text-[#F5F5F5] placeholder-white/20 focus:border-[#38BDF8]/60 focus:bg-[#38BDF8]/5 outline-none transition-all resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#38BDF8] text-[#050505] text-xs font-semibold uppercase tracking-wider hover:bg-white transition-all shadow-[0_0_20px_rgba(56,189,248,0.25)] cursor-pointer"
              >
                <span>Send via Email Client</span>
                <Send size={13} />
              </button>

              <button
                type="button"
                onClick={handleCopyMessage}
                disabled={!formData.message}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-white/[0.08] bg-white/[0.02] text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-white/20 text-xs font-mono transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                {isCopied ? (
                  <>
                    <CheckCircle2 size={13} className="text-emerald-400" />
                    <span className="text-emerald-400">Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>Copy Text</span>
                  </>
                )}
              </button>
            </div>

            <AnimatePresence>
              {isPrepared && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="p-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs font-mono flex items-center gap-2"
                >
                  <CheckCircle2 size={14} />
                  <span>Email client opened with pre-filled details. Looking forward to connecting!</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
}
