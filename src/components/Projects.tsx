"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView, useMotionValue, useTransform } from "framer-motion";
import { ExternalLink, Library, Film, FileText, X, Server, Database, LayoutDashboard } from "lucide-react";
import { FaGithub } from "react-icons/fa";

interface Project {
  title: string;
  tech: string[];
  features: string[];
  description: string;
  githubUrl: string;
  liveUrl?: string;
  color: string; // Tailored gradients
  icon: React.ReactNode;
}

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-150, 150], [12, -12]);
  const rotateY = useTransform(x, [-150, 150], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`perspective-1000 transition-all duration-100 ${className}`}
    >
      <div style={{ transform: "translateZ(20px)" }} className="w-full h-full">
        {children}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: "Nova Library Management System",
      tech: ["Python", "Flask", "React", "SQLite", "REST APIs", "Git"],
      features: [
        "Interactive book search, inventory status, and logs",
        "JWT-based member authentication & admin privileges",
        "Dynamic dashboard metrics showing total books and active loans",
        "Integrated SQLite database layer for secure transactions",
      ],
      description: "A full-stack library management system featuring custom authentication, book issues tracking, and dashboard administration panel. Combines a Flask microservice with a React user UI.",
      githubUrl: "https://github.com/Shashank761898",
      liveUrl: "#",
      color: "from-cyan-500 via-blue-500 to-indigo-600",
      icon: <Library className="w-7 h-7" />,
    },
    {
      title: "JioHotstar Web Application",
      tech: ["Java", "JSP", "MySQL", "Maven", "Apache Tomcat", "Jenkins"],
      features: [
        "Dynamic content rendering using Java Servlets & JSP pages",
        "Secure user authentication and relational catalog navigation",
        "CI/CD setup deploying automated packages using Jenkins pipelines",
        "Structured query schemas configured inside MySQL database engine",
      ],
      description: "A server-rendered video catalog web app mimicking streaming services. Focuses on servlet architectures, Java backend setups, database relations, and Tomcat deployments.",
      githubUrl: "https://github.com/Shashank761898",
      liveUrl: "#",
      color: "from-red-500 via-orange-500 to-yellow-600",
      icon: <Film className="w-7 h-7" />,
    },
    {
      title: "BSR Resume Maker",
      tech: ["React", "Node.js", "Express.js", "MongoDB", "REST APIs"],
      features: [
        "Interactive resume editor with live templates updating",
        "PDF download integration via server-side rendering routes",
        "Custom formatting schemas stored inside MongoDB database",
        "Full RESTful endpoints connecting CV data with editor layers",
      ],
      description: "A web application simplifying resume creation. Users can construct, preview, and download custom resume templates dynamically. Powered by MERN stack components.",
      githubUrl: "https://github.com/Shashank761898",
      liveUrl: "#",
      color: "from-purple-500 via-pink-500 to-red-500",
      icon: <FileText className="w-7 h-7" />,
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 border-b border-border-theme bg-bg-theme relative" ref={containerRef}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.02)_0%,transparent_65%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight mb-4 text-text-theme">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme neon-text-glow font-black">
              Projects
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <TiltCard
              key={project.title}
              className="h-full"
            >
              {/* Outer border wrapper for gradient border effect */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4 }}
                className="p-[1px] rounded-2xl bg-border-theme hover:bg-gradient-to-r hover:from-primary-theme hover:via-secondary-theme hover:to-accent-theme transition-all duration-500 h-full flex flex-col shadow-sm hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]"
              >
                {/* Inner glass card container */}
                <div className="w-full h-full rounded-[15px] bg-card-theme/75 backdrop-blur-xl overflow-hidden flex flex-col relative group text-text-theme">
                  
                  {/* Visual Header */}
                  <div className={`h-36 bg-gradient-to-r ${project.color} p-5 flex flex-col justify-between relative`}>
                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none" />
                    
                    <div className="p-2.5 rounded-lg bg-black/25 border border-white/10 text-white w-fit animate-float">
                      {project.icon}
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mt-3">
                      {project.tech.slice(0, 3).map((t) => (
                        <span key={t} className="px-2.5 py-0.5 rounded bg-black/40 text-[9px] font-mono text-white uppercase tracking-wider font-bold">
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span className="px-1.5 py-0.5 rounded bg-black/40 text-[9px] font-mono text-white font-bold">
                          +{project.tech.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-text-theme mb-2 group-hover:text-primary-theme transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-text-theme/70 mb-5 leading-relaxed flex-1 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Actions */}
                    <div className="flex items-center justify-between gap-4 mt-auto border-t border-border-theme pt-4">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[11px] font-mono text-text-theme/60 hover:text-primary-theme transition-colors font-bold"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>

                      <button
                        onClick={() => setSelectedProject(project)}
                        className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary-theme to-accent-theme text-[10px] font-mono text-white hover:scale-105 active:scale-95 transition-all shadow-[0_0_10px_rgba(59,130,246,0.15)] font-bold cursor-none"
                      >
                        Details
                      </button>
                    </div>
                  </div>

                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>

        {/* Details Overlay Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="w-full max-w-2xl rounded-2xl border border-border-theme bg-bg-theme p-6 md:p-8 relative shadow-2xl overflow-y-auto max-h-[85vh] scrollbar-thin text-text-theme"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-card-theme/80 border border-border-theme text-text-theme/70 hover:text-primary-theme hover:border-primary-theme/30 cursor-none"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-4 rounded-xl bg-gradient-to-r ${selectedProject.color} text-white`}>
                    {selectedProject.icon}
                  </div>
                  <div>
                    <span className="text-xs font-mono text-primary-theme font-bold tracking-widest uppercase">
                      SPECIFICATION_LOG
                    </span>
                    <h3 className="text-2xl font-extrabold text-text-theme">{selectedProject.title}</h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-text-theme/85 leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                {/* Tech Badges */}
                <div className="mb-6">
                  <h4 className="text-xs font-mono text-text-theme/40 uppercase tracking-wider mb-2.5">
                    Tech Stack Badges
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-full border border-border-theme bg-card-theme text-xs text-primary-theme font-mono font-bold shadow-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h4 className="text-xs font-mono text-text-theme/40 uppercase tracking-wider mb-3">
                    Project Features
                  </h4>
                  <div className="grid grid-cols-1 gap-2.5">
                    {selectedProject.features.map((f, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-sm text-text-theme/80">
                        <span className="text-primary-theme mt-1 select-none">•</span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Schematic */}
                <div className="p-4 rounded-xl border border-border-theme bg-card-theme/60 font-mono text-xs text-text-theme/60 mb-8 overflow-x-auto">
                  <div className="flex items-center justify-between gap-4 min-w-[450px]">
                    <div className="flex flex-col items-center p-2.5 border border-border-theme rounded-lg bg-bg-theme w-28">
                      <LayoutDashboard className="w-5 h-5 text-secondary-theme mb-1" />
                      <span>Client UI</span>
                    </div>
                    <span className="text-secondary-theme animate-pulse">← REST →</span>
                    <div className="flex flex-col items-center p-2.5 border border-border-theme rounded-lg bg-bg-theme w-28">
                      <Server className="w-5 h-5 text-primary-theme mb-1" />
                      <span>Server Engine</span>
                    </div>
                    <span className="text-accent-theme animate-pulse">← SQL →</span>
                    <div className="flex flex-col items-center p-2.5 border border-border-theme rounded-lg bg-bg-theme w-28">
                      <Database className="w-5 h-5 text-accent-theme mb-1" />
                      <span>Database Layer</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl border border-border-theme bg-card-theme text-sm font-bold text-text-theme hover:bg-card-theme/90 hover:border-primary-theme/35 transition-all shadow-sm cursor-none"
                  >
                    <FaGithub className="w-4 h-4 text-primary-theme" />
                    <span>View Repository</span>
                  </a>
                  
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme text-sm font-bold text-white shadow-sm hover:scale-103 transition-all cursor-none"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Launch Preview</span>
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
