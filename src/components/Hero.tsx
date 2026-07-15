"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, Download, Sparkles, User } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode, SiHackerrank } from "react-icons/si";
import { motion, useScroll, useTransform } from "framer-motion";

const TYPING_ROLES = [
  "Java Full Stack Developer",
  "Software Engineer",
  "Problem Solver",
  "Open Source Learner",
];

// Isolated typing text component to prevent re-rendering the whole Hero section on every character type
function TypingText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentRole = TYPING_ROLES[roleIndex];
    const typingSpeed = isDeleting ? 25 : 60;

    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length === currentRole.length) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
        } else {
          timer = setTimeout(handleTyping, typingSpeed);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length);
        } else {
          timer = setTimeout(handleTyping, typingSpeed);
        }
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <div className="h-10 text-xl md:text-2xl font-sans text-text-theme/80 font-bold mb-8 flex items-center justify-center lg:justify-start gap-1 select-none">
      <span className="text-primary-theme neon-text-glow">
        {displayText}
      </span>
      <span className="w-1.5 h-6 bg-accent-theme animate-terminal-blink" />
    </div>
  );
}

export default function Hero() {
  const [isImgError, setIsImgError] = useState(false);

  // Parallax offsets (stable, transforms only y-axis translation to avoid scale conflicts)
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 800], [0, -60]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-6 overflow-hidden cyber-grid"
    >
      {/* Background Soft Gradients */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-primary-theme/10 rounded-full blur-[100px] pointer-events-none animate-float" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-accent-theme/8 rounded-full blur-[125px] pointer-events-none animate-float-delayed" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 bg-secondary-theme/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Bio Details */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary-theme/35 bg-primary-theme/5 backdrop-blur-md text-xs font-mono text-primary-theme uppercase tracking-wider mb-6 font-bold"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary-theme" />
            <span>Core System Online</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-sans font-extrabold tracking-tight mb-4"
          >
            <span className="text-text-theme">Shashank</span>{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme neon-text-glow font-black">
              Singh
            </span>
          </motion.h1>

          {/* Typing subtitle leaf component */}
          <TypingText />

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-text-theme/70 font-medium max-w-xl mb-10 leading-relaxed"
          >
            Aspiring Software Engineer focused on building clean, high-performance Java frameworks, relational databases, and responsive full-stack applications.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#contact"
              className="clickable flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-xl font-bold tracking-wide bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme text-white shadow-[0_4px_25px_rgba(59,130,246,0.25)] hover:shadow-[0_4px_35px_rgba(59,130,246,0.45)] hover:scale-105 transition-all duration-300 border border-white/10"
            >
              <span>Hire Me</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="/resume.pdf"
              download="Shashank_Singh_Resume.pdf"
              className="clickable flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-xl font-bold tracking-wide border border-border-theme bg-card-theme/85 backdrop-blur-md text-text-theme hover:bg-card-theme hover:border-primary-theme/50 hover:scale-105 transition-all duration-300"
            >
              <Download className="w-4 h-4 text-primary-theme" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Profiles */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center gap-5 mt-10"
          >
            <a
              href="https://github.com/Shashank761898"
              target="_blank"
              rel="noopener noreferrer"
              className="clickable p-3.5 rounded-xl border border-border-theme bg-card-theme/80 text-text-theme/70 hover:text-primary-theme hover:scale-115 hover:border-primary-theme/40 transition-all shadow-sm"
              aria-label="GitHub"
            >
              <FaGithub className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/shashank-singh-raja-putra-b7641532b/"
              target="_blank"
              rel="noopener noreferrer"
              className="clickable p-3.5 rounded-xl border border-border-theme bg-card-theme/80 text-text-theme/70 hover:text-secondary-theme hover:scale-115 hover:border-secondary-theme/40 transition-all shadow-sm"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a
              href="https://leetcode.com/u/Shashank_76/"
              target="_blank"
              rel="noopener noreferrer"
              className="clickable p-3.5 rounded-xl border border-border-theme bg-card-theme/80 text-text-theme/70 hover:text-yellow-500 hover:scale-115 hover:border-yellow-500/40 transition-all shadow-sm"
              aria-label="LeetCode"
            >
              <SiLeetcode className="w-5 h-5" />
            </a>
            <a
              href="https://www.hackerrank.com/profile/shashanksinghra6"
              target="_blank"
              rel="noopener noreferrer"
              className="clickable p-3.5 rounded-xl border border-border-theme bg-card-theme/80 text-text-theme/70 hover:text-green-500 hover:scale-115 hover:border-green-500/40 transition-all shadow-sm"
              aria-label="HackerRank"
            >
              <SiHackerrank className="w-5 h-5" />
            </a>
          </motion.div>

        </div>

        {/* Right Column: Large Circular Profile Image & Falling Particles */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            style={{ y: yParallax }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
            className="relative w-80 h-80 md:w-96 md:h-96"
          >
            {/* Background Particles behind photo */}
            <div className="absolute inset-0 pointer-events-none -z-10">
              <span className="absolute w-2 h-2 rounded-full bg-primary-theme/60 blur-[1px] animate-float top-6 left-12" style={{ animationDuration: "4s" }} />
              <span className="absolute w-3 h-3 rounded-full bg-accent-theme/40 blur-[1px] bottom-10 left-6 animate-float-delayed" style={{ animationDuration: "7s" }} />
              <span className="absolute w-2.5 h-2.5 rounded-full bg-secondary-theme/50 blur-[1px] top-1/2 right-2 animate-float" style={{ animationDuration: "5s" }} />
            </div>

            {/* Glowing animated spin ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary-theme via-secondary-theme to-accent-theme animate-spin-slow opacity-60 blur-[6px] -z-10" style={{ padding: "3px" }} />
            <div className="absolute inset-2 rounded-full bg-bg-theme -z-10" />

            {/* Glowing pulse ring */}
            <div className="absolute -inset-4 rounded-full border border-primary-theme/20 animate-pulse -z-10" style={{ animationDuration: "3s" }} />

            {/* Photo frame with glass effect */}
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-border-theme bg-card-theme backdrop-blur-md shadow-theme-glow relative">
              {!isImgError ? (
                <Image
                  src="/profile.png?v=4"
                  alt="Shashank Singh"
                  fill
                  priority
                  unoptimized={true} // Serves direct static asset to bypass optimization issues
                  onError={() => setIsImgError(true)}
                  className="object-cover object-center"
                />
              ) : (
                /* Fallback Glowing initials avatar */
                <div className="w-full h-full bg-gradient-to-br from-primary-theme/10 via-card-theme to-accent-theme/10 flex flex-col items-center justify-center text-5xl font-mono text-primary-theme font-extrabold tracking-wider">
                  <User className="w-16 h-16 text-primary-theme mb-1 animate-pulse" />
                  <span>SS</span>
                </div>
              )}
            </div>
            
            {/* Floating tag */}
            <div className="absolute bottom-4 right-0 px-4 py-2 rounded-xl bg-card-theme border border-primary-theme/50 backdrop-blur-md shadow-sm text-[10px] font-mono text-primary-theme flex items-center gap-1.5 animate-float select-none font-bold">
              <span className="w-2 h-2 rounded-full bg-primary-theme animate-pulse" />
              <span>ACTIVE_DEV</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
