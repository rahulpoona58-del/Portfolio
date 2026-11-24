"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-14 px-6 sm:px-8 max-w-6xl mx-auto w-full border-t border-white/[0.08] text-xs font-mono text-[#71717A]">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8">
        {/* Left */}
        <div>
          <span className="font-heading text-sm font-bold text-[#F5F5F5] block">
            Rahul Poona
          </span>
          <span className="text-[11px] text-[#A1A1AA]">
            Final-Year B.Tech CSE &bull; Parul University, Vadodara
          </span>
        </div>

        {/* Center */}
        <div className="text-[11px] text-[#A1A1AA]">
          Software Developer | Data Analytics
        </div>

        {/* Right */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
          <a
            href="https://www.linkedin.com/in/rahul-poona-438a24344/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#38BDF8] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/rahulpoona58-del"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F5F5F5] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://leetcode.com/u/RahulPoona_08/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#38BDF8] transition-colors"
          >
            LeetCode
          </a>
          <a
            href="mailto:rahulpoona58@gmail.com"
            className="hover:text-[#38BDF8] transition-colors"
          >
            Email
          </a>
          <a
            href="/Rahul-Poona-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Rahul-Poona-Resume.pdf"
            className="hover:text-[#F5F5F5] transition-colors"
          >
            Resume
          </a>
          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg border border-white/[0.08] text-[#F5F5F5] hover:bg-white/[0.05] transition-all ml-1 cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>

      <div className="border-t border-white/[0.04] pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-[#71717A]">
        <span>&copy; {new Date().getFullYear()} Rahul Poona. All rights reserved.</span>
        <span>Designed &amp; Built with TypeScript &bull; Production Ready</span>
      </div>
    </footer>
  );
}
