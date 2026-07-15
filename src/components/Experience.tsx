"use client";

import React, { useRef } from "react";
import { useInView, motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, ChevronRight, Terminal } from "lucide-react";

interface Internship {
  role: string;
  org: string;
  duration: string;
  location: string;
  color: string;
  tasks: string[];
}

export default function Experience() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const internships: Internship[] = [
    {
      role: "Python | AI Full Stack Intern",
      org: "Careerschool HR Solutions",
      duration: "June 2026 – July 2026",
      location: "Chennai, Tamil Nadu, India",
      color: "from-blue-500 to-indigo-600",
      tasks: [
        "Collaborated on designing Python-centric backend logic using Django frameworks",
        "Integrated SQLite database layers for local transactional consistency and secure queries",
        "Configured modular RESTful API endpoints for asynchronous client interactions",
        "Constructed structural UI designs using core HTML5, CSS3, and JavaScript logic",
      ],
    },
    {
      role: "AWS Cloud Computing & DevOps Intern",
      org: "APSSDC",
      duration: "May 2026 – July 2026",
      location: "Andhra Pradesh, India (Remote)",
      color: "from-cyan-500 to-teal-600",
      tasks: [
        "Configured continuous integration pipelines using Jenkins for package builds",
        "Managed dependency builds using Maven tools inside Tomcat app servers",
        "Deployed testing environments across AWS EC2 cloud compute servers",
        "Administered target application layers using container orchestration logic",
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 px-6 border-b border-border-theme bg-bg-theme relative" ref={containerRef}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-theme/5 to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto">
        
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight mb-4 text-text-theme">
            Internship{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme neon-text-glow font-black">
              Timeline
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Timeline Path */}
        <div className="relative border-l-2 border-border-theme ml-4 md:ml-32 md:pl-8 space-y-16 py-4">
          
          {internships.map((intern, idx) => {
            return (
              <div key={intern.role} className="relative group">
                
                {/* Timeline Icon Node */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ type: "spring", stiffness: 300, delay: idx * 0.3 }}
                  className="absolute -left-[27px] top-1 p-2 rounded-full border border-border-theme bg-bg-theme text-primary-theme group-hover:border-primary-theme/50 group-hover:text-accent-theme transition-colors duration-300"
                >
                  <Briefcase className="w-4 h-4" />
                </motion.div>

                {/* Left side Date Label for Desktop */}
                <div className="hidden md:block absolute -left-48 top-2 text-right w-36">
                  <span className="text-sm font-mono text-text-theme/50 font-semibold flex items-center justify-end gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {intern.duration}
                  </span>
                </div>

                {/* Main Card */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                  className="p-6 md:p-8 ml-6 rounded-2xl border border-border-theme bg-card-theme/75 backdrop-blur-md hover:border-primary-theme/40 hover:shadow-[0_0_20px_rgba(59,130,246,0.08)] transition-all duration-300 shadow-sm relative overflow-hidden text-text-theme"
                >
                  {/* Glowing corners */}
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${intern.color} opacity-5 blur-2xl group-hover:opacity-10 transition-opacity duration-300`} />

                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-6">
                    <div>
                      <span className="text-xs font-mono text-primary-theme font-bold tracking-wider uppercase flex items-center gap-1.5">
                        <span>{intern.org}</span>
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold text-text-theme group-hover:text-primary-theme transition-all duration-300">
                        {intern.role}
                      </h3>
                      <span className="flex items-center gap-1.5 text-xs text-text-theme/40 font-mono mt-1">
                        <MapPin className="w-3 h-3 text-text-theme/30" />
                        <span>{intern.location}</span>
                      </span>
                    </div>

                    {/* Date label mobile fallback */}
                    <div className="md:hidden flex items-center gap-1.5 text-xs font-mono text-text-theme/50 bg-card-theme/80 border border-border-theme px-3 py-1 rounded-lg w-fit">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{intern.duration}</span>
                    </div>
                  </div>

                  {/* Core Tasks */}
                  <div className="space-y-3.5">
                    {intern.tasks.map((task, taskIdx) => (
                      <div key={taskIdx} className="flex items-start gap-3 text-sm text-text-theme/70 leading-relaxed">
                        <ChevronRight className="w-4 h-4 text-primary-theme shrink-0 mt-0.5" />
                        <span>{task}</span>
                      </div>
                    ))}
                  </div>

                </motion.div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
