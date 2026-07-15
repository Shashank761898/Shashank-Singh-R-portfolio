"use client";

import React from "react";
import { Mail, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode, SiHackerrank } from "react-icons/si";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 border-t border-border-theme bg-bg-theme relative">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10 text-text-theme">
        
        {/* Left Side: Copyright */}
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-1">
          <span className="text-sm font-semibold tracking-wide">
            © {new Date().getFullYear()} Shashank Singh. All Rights Reserved.
          </span>
          <span className="text-[10px] font-mono text-text-theme/40 uppercase tracking-widest">
            Built with Next.js & Tailwind CSS
          </span>
        </div>

        {/* Center: Social Icons */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/Shashank761898"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-theme/50 hover:text-primary-theme transition-colors cursor-none"
            aria-label="GitHub"
          >
            <FaGithub className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/shashank-singh-raja-putra-b7641532b/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-theme/50 hover:text-primary-theme transition-colors cursor-none"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a
            href="https://leetcode.com/u/Shashank_76/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-theme/50 hover:text-yellow-500 transition-colors cursor-none"
            aria-label="LeetCode"
          >
            <SiLeetcode className="w-5 h-5" />
          </a>
          <a
            href="https://www.hackerrank.com/profile/shashanksinghra6"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-theme/50 hover:text-green-500 transition-colors cursor-none"
            aria-label="HackerRank"
          >
            <SiHackerrank className="w-5 h-5" />
          </a>
          <a
            href="mailto:shashanksinghrajput76@gmail.com"
            className="text-text-theme/50 hover:text-accent-theme transition-colors cursor-none"
            aria-label="Gmail"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        {/* Right Side: Back to top button */}
        <button
          onClick={handleScrollToTop}
          className="p-3 rounded-xl border border-border-theme bg-card-theme/80 text-primary-theme hover:bg-card-theme hover:border-primary-theme/50 hover:scale-105 transition-all shadow-sm cursor-none"
          aria-label="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>

      </div>
    </footer>
  );
}
