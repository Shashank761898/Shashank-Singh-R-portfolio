"use client";

import React, { useEffect, useState, useRef } from "react";
import { useInView, motion } from "framer-motion";
import TerminalIntro from "./TerminalIntro";
import { Award, Code, FolderGit2, Cpu, GraduationCap } from "lucide-react";

interface CounterProps {
  value: number;
  suffix?: string;
  duration?: number;
}

function Counter({ value, suffix = "", duration = 1.5 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = value;
    const stepTime = Math.max(Math.floor((duration * 1000) / end), 15);

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-mono text-3xl md:text-4xl font-extrabold text-primary-theme">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-6 border-b border-border-theme bg-bg-theme relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-theme/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight mb-4 text-text-theme">
            System{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme neon-text-glow font-black">
              Introduction
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left panel: Info & Counters */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 text-primary-theme font-mono mb-4 text-sm font-semibold tracking-wider">
              <GraduationCap className="w-5 h-5 text-primary-theme" />
              <span>OVERVIEW_MODULE_ACTIVATED</span>
            </div>

            <p className="text-text-theme/75 font-medium text-base md:text-lg leading-relaxed mb-10">
              I am a passionate Computer Science Engineering student focused on Java Full Stack Development.
              I specialize in building scalable web applications using Java, Spring Boot, React, MySQL, Maven, Tomcat, GitHub, and AWS.
              I enjoy learning new tools and deploying high-quality software solutions.
            </p>

            {/* Counter widgets grid */}
            <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
              
              <div className="p-5 rounded-2xl border border-border-theme bg-card-theme/75 shadow-theme-glow backdrop-blur-md flex flex-col gap-2 hover:border-primary-theme/40 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)] transition-all group">
                <div className="flex items-center gap-2 text-text-theme/60 font-mono text-xs uppercase">
                  <Code className="w-3.5 h-3.5 text-primary-theme" />
                  <span>Projects</span>
                </div>
                <Counter value={3} />
              </div>

              <div className="p-5 rounded-2xl border border-border-theme bg-card-theme/75 shadow-theme-glow backdrop-blur-md flex flex-col gap-2 hover:border-secondary-theme/40 hover:shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all group">
                <div className="flex items-center gap-2 text-text-theme/60 font-mono text-xs uppercase">
                  <Award className="w-3.5 h-3.5 text-secondary-theme" />
                  <span>Internships</span>
                </div>
                <Counter value={2} />
              </div>

              <div className="p-5 rounded-2xl border border-border-theme bg-card-theme/75 shadow-theme-glow backdrop-blur-md flex flex-col gap-2 hover:border-accent-theme/40 hover:shadow-[0_0_15px_rgba(139,92,246,0.1)] transition-all group">
                <div className="flex items-center gap-2 text-text-theme/60 font-mono text-xs uppercase">
                  <Award className="w-3.5 h-3.5 text-accent-theme" />
                  <span>Certificates</span>
                </div>
                <Counter value={10} suffix="+" />
              </div>

              <div className="p-5 rounded-2xl border border-border-theme bg-card-theme/75 shadow-theme-glow backdrop-blur-md flex flex-col gap-2 hover:border-primary-theme/40 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)] transition-all group">
                <div className="flex items-center gap-2 text-text-theme/60 font-mono text-xs uppercase">
                  <Cpu className="w-3.5 h-3.5 text-primary-theme" />
                  <span>Technologies</span>
                </div>
                <Counter value={15} suffix="+" />
              </div>

            </div>
          </motion.div>

          {/* Right panel: Terminal Simulation */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-6"
          >
            <TerminalIntro />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
