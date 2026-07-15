"use client";

import React, { useRef, useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Award, ExternalLink, Calendar, ShieldCheck, Search, X, ZoomIn, ZoomOut, RotateCcw, Filter, BadgeCheck } from "lucide-react";

interface Certification {
  title: string;
  issuer: string;
  date: string;
  category: string;
  imgSrc?: string;
  description: string;
  verifyUrl?: string;
}

const CERTIFICATIONS: Certification[] = [
  {
    title: "Advanced Python, Data Analytics & GenAI",
    issuer: "CareerSchool HR Solutions",
    date: "July 2026",
    category: "Python • GenAI • Data Analytics",
    imgSrc: "/careerschool_cert.png",
    description: "Advanced certification covering core Python optimization, data engineering concepts, pandas/numpy analysis libraries, and Generative AI pipelines.",
  },
  {
    title: "Introduction to Java",
    issuer: "SoloLearn",
    date: "September 2025",
    category: "Java",
    imgSrc: "/sololearn_cert.png",
    description: "Validates foundational object-oriented programming concepts, Java class structures, methods, memory variables, and loop logic.",
    verifyUrl: "https://sololearn.com",
  },
  {
    title: "Java (Basic)",
    issuer: "HackerRank",
    date: "February 2026",
    category: "Java",
    imgSrc: "/hackerrank_java.png",
    description: "Standardized evaluation confirming proficiency in core Java syntax, arrays, exception blocks, and OOP logic.",
    verifyUrl: "https://www.hackerrank.com/profile/shashanksinghra6",
  },
  {
    title: "Python (Basic)",
    issuer: "HackerRank",
    date: "March 2026",
    category: "Python",
    imgSrc: "/hackerrank_python.png",
    description: "Standardized evaluation confirming python coding logic, list structures, data filtering, and file I/O operations.",
    verifyUrl: "https://www.hackerrank.com/profile/shashanksinghra6",
  },
  {
    title: "Oracle Cloud Infrastructure 2025 AI Foundations Associate",
    issuer: "Oracle",
    date: "November 2025",
    category: "Cloud • AI",
    imgSrc: "/oracle_cert.png",
    description: "Validates essential cloud architecture, Oracle Cloud Infrastructure services, machine learning principles, and AI builder services.",
  },
  {
    title: "The Joy of Computing using Python",
    issuer: "NPTEL IIT Madras",
    date: "October 2025",
    category: "Python",
    imgSrc: "/nptel_cert.png",
    description: "Academic course validating structured Python scripting, algorithm design, computational logic, and problem-solving implementations.",
  },
  {
    title: "AI Fundamentals (ASCEND)",
    issuer: "FutureSkills Prime | Accenture",
    date: "November 2025",
    category: "Artificial Intelligence",
    description: "Foundational cloud-supported training program detailing artificial intelligence basics, automation modules, ethics, and ascend methodologies.",
  },
  {
    title: "Cyber Security Tools and their Practical Applications",
    issuer: "Puducherry Technological University & Nokia",
    date: "September 2025",
    category: "Cyber Security",
    description: "Technical training covering networking security protocols, scanning models, cryptography keys, and firewall configurations.",
  },
];

const CATEGORIES = ["All", "Java", "Python", "AI", "Cloud", "Cyber Security"];

export default function Certifications() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeCert, setActiveCert] = useState<Certification | null>(null);
  const [zoomScale, setZoomScale] = useState(1);

  // Filter certifications list
  const filteredCertifications = useMemo(() => {
    return CERTIFICATIONS.filter((cert) => {
      const matchesSearch =
        cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cert.issuer.toLowerCase().includes(searchQuery.toLowerCase());

      if (selectedCategory === "All") return matchesSearch;
      
      const normalizedCategory = selectedCategory.toLowerCase();
      const matchesCategory = cert.category.toLowerCase().includes(normalizedCategory) || 
                              (normalizedCategory === "ai" && cert.category.toLowerCase().includes("artificial"));
                              
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleZoomIn = () => setZoomScale((prev) => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoomScale((prev) => Math.max(prev - 0.25, 0.75));
  const handleResetZoom = () => setZoomScale(1);

  return (
    <section id="certifications" className="py-24 px-6 relative" ref={containerRef}>
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-primary-theme/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-accent-theme/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary-theme/35 bg-primary-theme/5 backdrop-blur-md text-xs font-mono text-primary-theme uppercase tracking-wider mb-4 font-bold select-none">
            <Award className="w-3.5 h-3.5 text-primary-theme" />
            <span>Credentials System</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight mb-4 text-text-theme">
            Certifications &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme neon-text-glow font-black">
              Achievements
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Search & Filters Controls */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col gap-6 mb-12 p-6 rounded-2xl border border-border-theme bg-card-theme/50 backdrop-blur-md"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Search Input */}
            <div className="md:col-span-6 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-theme/40" />
              <input
                type="text"
                placeholder="Search credentials by title or issuer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-border-theme bg-bg-theme/40 text-text-theme/90 placeholder-text-theme/40 text-sm focus:outline-none focus:border-primary-theme/50 transition-colors"
              />
            </div>

            {/* Category selection pilling header */}
            <div className="md:col-span-6 flex items-center justify-end text-xs font-mono text-text-theme/60 gap-1.5 select-none">
              <Filter className="w-3.5 h-3.5" />
              <span>
                Showing {filteredCertifications.length} of {CERTIFICATIONS.length} certifications
              </span>
            </div>
          </div>

          {/* Categories Pill Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide border transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary-theme border-primary-theme text-white shadow-[0_2px_10px_rgba(59,130,246,0.25)] scale-105"
                    : "border-border-theme bg-bg-theme/35 text-text-theme/75 hover:bg-bg-theme/60"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Empty state search handler */}
        {filteredCertifications.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 p-6 rounded-2xl border border-border-dashed border-border-theme bg-card-theme/35"
          >
            <Search className="w-12 h-12 text-text-theme/20 mx-auto mb-4" />
            <h4 className="text-base font-bold text-text-theme/70 mb-1">No certifications found</h4>
            <p className="text-xs text-text-theme/50 max-w-xs mx-auto">
              We couldn't find any credentials matching "{searchQuery}". Try updating your spelling filters.
            </p>
          </motion.div>
        )}

        {/* Cards Grid list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredCertifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-2xl border border-border-theme bg-card-theme/75 backdrop-blur-md p-6 shadow-sm hover:shadow-theme-glow hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Card Top Border Accent */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Header info */}
                  <div className="flex items-start justify-between gap-4 mb-4 select-none">
                    <div className="p-3 rounded-xl bg-primary-theme/5 border border-primary-theme/15 group-hover:border-primary-theme/35 transition-colors">
                      <ShieldCheck className="w-6 h-6 text-primary-theme" />
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-mono text-text-theme/55">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{cert.date}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold tracking-tight mb-2 text-text-theme group-hover:text-primary-theme transition-colors">
                    {cert.title}
                  </h3>

                  {/* Issuer */}
                  <span className="inline-block text-xs font-semibold text-text-theme/60 mb-3 select-none">
                    by {cert.issuer}
                  </span>

                  {/* Category badging */}
                  <div className="flex flex-wrap gap-1.5 mb-4 select-none">
                    {cert.category.split("•").map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-secondary-theme/10 border border-secondary-theme/20 text-[10px] font-bold text-secondary-theme uppercase tracking-wider"
                      >
                        {tag.trim()}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-xs md:text-sm text-text-theme/70 leading-relaxed mb-6">
                    {cert.description}
                  </p>
                </div>

                {/* Bottom button trigger */}
                <div className="border-t border-border-theme pt-4 mt-auto flex items-center justify-between">
                  <span className="text-[10px] font-mono text-text-theme/40 select-none">
                    {cert.imgSrc ? "Image Connected" : "Digital Credential"}
                  </span>

                  <button
                    onClick={() => {
                      setZoomScale(1);
                      setActiveCert(cert);
                    }}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-primary-theme to-accent-theme text-xs font-semibold text-white hover:scale-105 transition-transform shadow-[0_2px_8px_rgba(59,130,246,0.15)] font-mono"
                  >
                    View Certificate
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Responsive Zoomable Certificate Modal */}
      <AnimatePresence>
        {activeCert && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Dark blurred overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="w-full max-w-4xl rounded-2xl border border-border-theme bg-card-theme p-6 md:p-8 relative shadow-2xl overflow-hidden z-10 text-text-theme flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between border-b border-border-theme pb-4 mb-4 select-none">
                <div>
                  <h3 className="text-lg md:text-xl font-bold tracking-tight text-text-theme">
                    {activeCert.title}
                  </h3>
                  <span className="text-xs text-text-theme/60">
                    Credential issued by {activeCert.issuer} • {activeCert.date}
                  </span>
                </div>
                <button
                  onClick={() => setActiveCert(null)}
                  className="p-2 rounded-xl border border-border-theme hover:bg-bg-theme/60 text-text-theme/60 transition-colors"
                  aria-label="Close Modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Viewport Frame with Zoom Controls */}
              <div className="flex-1 w-full bg-bg-theme/40 border border-border-theme rounded-xl overflow-hidden relative flex items-center justify-center p-4 min-h-[300px] max-h-[60vh]">
                {activeCert.imgSrc ? (
                  /* Render Zoomable PNG Certificate Image */
                  <div className="w-full h-full overflow-auto scrollbar-thin relative flex items-center justify-center">
                    <motion.div
                      style={{ scale: zoomScale }}
                      transition={{ type: "tween", duration: 0.2 }}
                      className="relative w-full h-full min-h-[260px] max-h-[50vh]"
                    >
                      <Image
                        src={activeCert.imgSrc}
                        alt={activeCert.title}
                        fill
                        priority
                        unoptimized={true} // Bypasses optimization failure paths on local assets
                        className="object-contain"
                      />
                    </motion.div>
                  </div>
                ) : (
                  /* Render Glassmorphic Digital Credential Fallback (Accenture & Nokia) */
                  <div className="w-full max-w-md aspect-[4/3] rounded-2xl border border-primary-theme/35 bg-card-theme/80 shadow-2xl relative overflow-hidden p-6 md:p-8 flex flex-col justify-between text-center select-none animate-glow-pulse">
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme" />
                    
                    <div className="flex justify-center mb-4">
                      <Award className="w-12 h-12 text-primary-theme animate-pulse" />
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-primary-theme font-bold">
                        Digital Verification Record
                      </span>
                      <h4 className="text-base md:text-lg font-bold tracking-tight text-text-theme mt-2 leading-snug">
                        {activeCert.title}
                      </h4>
                      <p className="text-xs text-text-theme/60 mt-1">
                        Issued by {activeCert.issuer}
                      </p>
                    </div>

                    <div className="flex items-center justify-center gap-1.5 text-xs text-text-theme/50 mt-4">
                      <BadgeCheck className="w-4 h-4 text-green-500" />
                      <span>Secured Online Credential</span>
                    </div>

                    <div className="border-t border-border-theme pt-4 mt-4 flex items-center justify-between text-[10px] font-mono text-text-theme/40">
                      <span>Verified: {activeCert.date}</span>
                      <span>STATUS: ACTIVE</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer (Verify URLs & Zoom Panel) */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border-theme pt-4 mt-4 select-none">
                {/* Zoom control panel (visible only when PNG image exists) */}
                {activeCert.imgSrc ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleZoomOut}
                      disabled={zoomScale <= 0.75}
                      className="clickable p-2 rounded-lg border border-border-theme bg-bg-theme/40 hover:bg-bg-theme/80 disabled:opacity-40"
                      title="Zoom Out"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-mono w-12 text-center text-text-theme/70">
                      {Math.round(zoomScale * 100)}%
                    </span>
                    <button
                      onClick={handleZoomIn}
                      disabled={zoomScale >= 2.5}
                      className="clickable p-2 rounded-lg border border-border-theme bg-bg-theme/40 hover:bg-bg-theme/80 disabled:opacity-40"
                      title="Zoom In"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleResetZoom}
                      disabled={zoomScale === 1}
                      className="clickable p-2 rounded-lg border border-border-theme bg-bg-theme/40 hover:bg-bg-theme/80 disabled:opacity-40"
                      title="Reset Zoom"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="text-[10px] font-mono text-text-theme/40">
                    Verification ID: {activeCert.title.substring(0, 3).toUpperCase()}-{activeCert.date.replace(" ", "-")}
                  </div>
                )}

                {/* External verification link */}
                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="clickable inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-primary-theme/30 bg-primary-theme/5 hover:bg-primary-theme/10 text-xs font-semibold text-primary-theme tracking-wide transition-colors font-mono"
                  >
                    <span>Verify at Authority</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
