"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FileText, Eye, Download, Sparkles, Server, Code2 } from "lucide-react";

export default function ResumeSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="resume" className="py-24 px-6 border-b border-border-theme bg-bg-theme relative" ref={containerRef}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.02)_0%,transparent_60%)] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto">
        
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight mb-4 text-text-theme">
            Curriculum{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme neon-text-glow font-black">
              Vitae
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Resume Glassmorphism card */}
        {isInView && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative group p-8 rounded-2xl border border-border-theme bg-card-theme/75 shadow-theme-glow backdrop-blur-md overflow-hidden max-w-2xl mx-auto hover:border-primary-theme/40 transition-all text-text-theme"
          >
            {/* Ambient glows */}
            <div className="absolute -top-16 -left-16 w-32 h-32 bg-primary-theme/10 rounded-full blur-xl pointer-events-none" />
            <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-accent-theme/10 rounded-full blur-xl pointer-events-none" />

            <div className="flex flex-col items-center">
              
              {/* Icon */}
              <div className="p-5 rounded-2xl bg-primary-theme/5 border border-primary-theme/10 text-primary-theme mb-6 animate-float">
                <FileText className="w-12 h-12" />
              </div>

              {/* Title & Info */}
              <h3 className="text-xl font-bold mb-2 tracking-wide">Shashank Singh — Resume</h3>
              <p className="text-xs font-mono text-text-theme/55 mb-8 uppercase tracking-widest flex items-center gap-1.5 font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-accent-theme animate-pulse" />
                <span>Format: PDF / Size: ~129 KB</span>
              </p>

              {/* Simulated visual thumbnail */}
              <div className="w-full h-44 rounded-xl border border-border-theme bg-bg-theme/40 p-4 mb-8 font-mono text-[10px] text-text-theme/60 overflow-hidden relative select-none">
                <div className="flex justify-between items-center border-b border-border-theme pb-2 mb-3">
                  <div className="flex flex-col">
                    <span className="font-extrabold text-text-theme/80 text-xs">SHASHANK SINGH</span>
                    <span>Java Full Stack Developer</span>
                  </div>
                  <span>Andhra Pradesh, IN</span>
                </div>

                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-4 border-r border-border-theme pr-2 flex flex-col gap-1.5">
                    <span className="text-primary-theme font-bold">CONTACT</span>
                    <span>Gmail / GitHub / LinkedIn</span>
                    <span className="text-primary-theme font-bold mt-1">CORE TECH</span>
                    <div className="flex items-center gap-1">
                      <Code2 className="w-3.5 h-3.5 text-accent-theme" />
                      <span>Java, Spring Boot</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Server className="w-3.5 h-3.5 text-accent-theme" />
                      <span>React, MySQL</span>
                    </div>
                  </div>

                  <div className="col-span-8 flex flex-col gap-2">
                    <span className="text-accent-theme font-bold">EDUCATION</span>
                    <span>B.Tech CSE — Madanapalle Institute (MITS) [2028]</span>
                    <span className="text-accent-theme font-bold mt-1">EXPERIENCE</span>
                    <span>• Python | AI Fullstack Intern — Careerschool HR Solutions</span>
                    <span>• AWS Cloud Computing & DevOps Intern — APSSDC</span>
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-bg-theme/80 to-transparent" />
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
                
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 w-full py-4 rounded-xl font-bold border border-border-theme bg-card-theme/80 backdrop-blur-md text-text-theme hover:bg-card-theme hover:border-primary-theme/40 hover:scale-102 transition-all duration-300 cursor-none"
                >
                  <Eye className="w-4 h-4 text-primary-theme" />
                  <span>Preview Resume</span>
                </a>

                <a
                  href="/resume.pdf"
                  download="Shashank_Singh_Resume.pdf"
                  className="flex-1 flex items-center justify-center gap-2 w-full py-4 rounded-xl font-bold bg-gradient-to-r from-primary-theme to-accent-theme text-white shadow-sm hover:scale-102 transition-all duration-300 cursor-none"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>

              </div>

            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
}
