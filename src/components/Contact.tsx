"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

// Inline social SVGs for robust builds
const Github = ({ size = 14, className = "" }: { size?: number; className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 14, className = "" }: { size?: number; className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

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

    // Mock network call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      // Auto clear success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-24 px-6 lg:px-12 relative overflow-hidden bg-bg-dark">
      {/* Background glow shadow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-glow-radial pointer-events-none z-0" />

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
            Get In <span className="bg-gradient-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent">Touch</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-text-secondary text-sm sm:text-base max-w-xl mx-auto"
          >
            I&apos;m always open to discussing opportunities, collaborations, and exciting AI projects.
          </motion.p>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-blue to-accent-cyan mx-auto rounded-full mt-4" />
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Let's Connect Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="glass-card p-6 sm:p-8 h-full flex flex-col justify-between space-y-8">
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Let&apos;s Connect</h3>
                <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                  Whether you have a project idea, a collaboration opportunity, or just want to say hello, feel free to reach out. I will get back to you as soon as possible!
                </p>
              </div>

              {/* Contact Details List */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-white/5 border border-white/5 text-accent-cyan">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-white/40 uppercase tracking-widest block">Email</span>
                    <a href="mailto:rahulpoona.dev@gmail.com" className="text-sm sm:text-base text-white hover:text-accent-cyan transition-colors">
                      rahulpoona.dev@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-white/5 border border-white/5 text-accent-blue">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-white/40 uppercase tracking-widest block">Phone</span>
                    <a href="tel:+919876543210" className="text-sm sm:text-base text-white hover:text-accent-cyan transition-colors">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-white/5 border border-white/5 text-accent-cyan">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-white/40 uppercase tracking-widest block">Location</span>
                    <span className="text-sm sm:text-base text-white">
                      Vadodara, Gujarat, India
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Connect Badge Link cards */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/5 hover:border-accent-blue/30 text-text-secondary hover:text-accent-blue text-xs font-semibold transition-all hover:scale-105"
                >
                  <Linkedin size={14} />
                  LinkedIn
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/5 hover:border-accent-blue/30 text-text-secondary hover:text-accent-blue text-xs font-semibold transition-all hover:scale-105"
                >
                  <Github size={14} />
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Modern Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-6 sm:p-8 h-full">
              <form onSubmit={handleSubmit} className="space-y-5 flex flex-col h-full justify-between">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="name" className="text-xs font-semibold text-text-secondary">Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/15 focus:border-accent-cyan/60 focus:ring-1 focus:ring-accent-cyan/60 focus:shadow-glow-cyan-sm text-sm text-white placeholder-white/30 transition-all outline-none"
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="email" className="text-xs font-semibold text-text-secondary">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/15 focus:border-accent-cyan/60 focus:ring-1 focus:ring-accent-cyan/60 focus:shadow-glow-cyan-sm text-sm text-white placeholder-white/30 transition-all outline-none"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="subject" className="text-xs font-semibold text-text-secondary">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Collaboration Project Idea"
                      className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/15 focus:border-accent-cyan/60 focus:ring-1 focus:ring-accent-cyan/60 focus:shadow-glow-cyan-sm text-sm text-white placeholder-white/30 transition-all outline-none"
                    />
                  </div>

                  {/* Message */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="message" className="text-xs font-semibold text-text-secondary">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell me about your project details..."
                      className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/15 focus:border-accent-cyan/60 focus:ring-1 focus:ring-accent-cyan/60 focus:shadow-glow-cyan-sm text-sm text-white placeholder-white/30 transition-all outline-none resize-none"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-gradient-to-r from-accent-blue to-accent-cyan text-white text-sm font-bold hover:shadow-glow-cyan hover:scale-[1.01] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={15} />
                        Send Message
                      </>
                    )}
                  </button>

                  {/* Success Alert */}
                  <AnimatePresence>
                    {isSubmitted && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium flex items-center gap-2 justify-center shadow-[0_0_15px_rgba(16,185,129,0.15)]"
                      >
                        <CheckCircle2 size={14} />
                        Thank you! Your message has been sent successfully.
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
