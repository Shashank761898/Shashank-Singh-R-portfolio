"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { 
  FaJava, FaPython, FaJs, FaHtml5, FaCss3Alt, FaReact, FaGitAlt, FaGithub, FaDatabase 
} from "react-icons/fa";
import { 
  SiTailwindcss, SiMysql, SiExpress, SiNodedotjs, SiPostman 
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";

interface SkillItem {
  name: string;
  icon: React.ReactNode;
  color: string; // Dynamic shadow color classes
}

interface SkillCategory {
  categoryName: string;
  skills: SkillItem[];
}

export default function Skills() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const categories: SkillCategory[] = [
    {
      categoryName: "Languages",
      skills: [
        { name: "Java", icon: <FaJava className="w-6 h-6 text-amber-500" />, color: "shadow-[0_0_15px_rgba(245,158,11,0.15)] border-amber-500/20 hover:shadow-[0_0_22px_rgba(245,158,11,0.45)] hover:border-amber-500" },
        { name: "Python", icon: <FaPython className="w-6 h-6 text-blue-500" />, color: "shadow-[0_0_15px_rgba(59,130,246,0.15)] border-blue-500/20 hover:shadow-[0_0_22px_rgba(59,130,246,0.45)] hover:border-blue-500" },
        { name: "JavaScript", icon: <FaJs className="w-6 h-6 text-yellow-500" />, color: "shadow-[0_0_15px_rgba(234,179,8,0.15)] border-yellow-500/20 hover:shadow-[0_0_22px_rgba(234,179,8,0.45)] hover:border-yellow-500" },
        { name: "SQL", icon: <FaDatabase className="w-6 h-6 text-sky-500" />, color: "shadow-[0_0_15px_rgba(14,165,233,0.15)] border-sky-500/20 hover:shadow-[0_0_22px_rgba(14,165,233,0.45)] hover:border-sky-500" },
      ],
    },
    {
      categoryName: "Frontend",
      skills: [
        { name: "HTML", icon: <FaHtml5 className="w-6 h-6 text-orange-500" />, color: "shadow-[0_0_15px_rgba(249,115,22,0.15)] border-orange-500/20 hover:shadow-[0_0_22px_rgba(249,115,22,0.45)] hover:border-orange-500" },
        { name: "CSS", icon: <FaCss3Alt className="w-6 h-6 text-blue-600" />, color: "shadow-[0_0_15px_rgba(59,130,246,0.15)] border-blue-500/20 hover:shadow-[0_0_22px_rgba(59,130,246,0.45)] hover:border-blue-500" },
        { name: "React", icon: <FaReact className="w-6 h-6 text-cyan-500" />, color: "shadow-[0_0_15px_rgba(6,182,212,0.15)] border-cyan-500/20 hover:shadow-[0_0_22px_rgba(6,182,212,0.45)] hover:border-cyan-500" },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="w-6 h-6 text-teal-500" />, color: "shadow-[0_0_15px_rgba(20,184,166,0.15)] border-teal-500/20 hover:shadow-[0_0_22px_rgba(20,184,166,0.45)] hover:border-teal-500" },
      ],
    },
    {
      categoryName: "Backend",
      skills: [
        { name: "Node.js", icon: <SiNodedotjs className="w-6 h-6 text-green-500" />, color: "shadow-[0_0_15px_rgba(34,197,94,0.15)] border-green-500/20 hover:shadow-[0_0_22px_rgba(34,197,94,0.45)] hover:border-green-500" },
        { name: "Express.js", icon: <SiExpress className="w-6 h-6 text-rose-500" />, color: "shadow-[0_0_15px_rgba(244,63,94,0.15)] border-rose-500/20 hover:shadow-[0_0_22px_rgba(244,63,94,0.45)] hover:border-rose-500" },
      ],
    },
    {
      categoryName: "Database",
      skills: [
        { name: "MySQL", icon: <SiMysql className="w-6 h-6 text-blue-500" />, color: "shadow-[0_0_15px_rgba(59,130,246,0.15)] border-blue-500/20 hover:shadow-[0_0_22px_rgba(59,130,246,0.45)] hover:border-blue-500" },
      ],
    },
    {
      categoryName: "Tools",
      skills: [
        { name: "Git", icon: <FaGitAlt className="w-6 h-6 text-red-500" />, color: "shadow-[0_0_15px_rgba(239,68,68,0.15)] border-red-500/20 hover:shadow-[0_0_22px_rgba(239,68,68,0.45)] hover:border-red-500" },
        { name: "GitHub", icon: <FaGithub className="w-6 h-6 text-zinc-500 dark:text-zinc-300" />, color: "shadow-[0_0_15px_rgba(148,163,184,0.1)] border-zinc-500/20 hover:shadow-[0_0_22px_rgba(148,163,184,0.35)] hover:border-zinc-400" },
        { name: "VS Code", icon: <VscCode className="w-6 h-6 text-blue-500" />, color: "shadow-[0_0_15px_rgba(59,130,246,0.15)] border-blue-500/20 hover:shadow-[0_0_22px_rgba(59,130,246,0.45)] hover:border-blue-500" },
        { name: "Postman", icon: <SiPostman className="w-6 h-6 text-orange-500" />, color: "shadow-[0_0_15px_rgba(249,115,22,0.15)] border-orange-500/20 hover:shadow-[0_0_22px_rgba(249,115,22,0.45)] hover:border-orange-500" },
      ],
    },
  ];

  const categoryVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (custom: number) => ({
      opacity: 1,
      scale: 1,
      transition: { delay: custom * 0.04, type: "spring" as const, stiffness: 100 }
    })
  };

  return (
    <section id="skills" className="py-24 px-6 border-b border-border-theme bg-bg-theme relative" ref={containerRef}>
      <div className="absolute top-1/4 left-1/10 w-80 h-80 bg-primary-theme/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-80 h-80 bg-accent-theme/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight mb-4 text-text-theme">
            Technical{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme neon-text-glow font-black">
              Skills
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Categories Stack */}
        <div className="space-y-12">
          {categories.map((cat, catIdx) => (
            <motion.div 
              key={cat.categoryName}
              variants={categoryVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="flex flex-col gap-4"
            >
              <h3 className="text-lg font-mono text-secondary-theme font-bold tracking-wide flex items-center gap-2">
                <span className="text-text-theme/40">[{catIdx + 1}]</span>
                <span>{cat.categoryName}</span>
                <span className="flex-1 h-[1px] bg-border-theme ml-4" />
              </h3>

              <div className="flex flex-wrap gap-4">
                {cat.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skill.name}
                    custom={skillIdx}
                    variants={badgeVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    whileHover={{ scale: 1.05 }}
                    className={`flex items-center gap-3 px-5 py-3.5 rounded-xl border bg-card-theme/75 backdrop-blur-md transition-all duration-300 ${skill.color} text-text-theme shadow-sm select-none font-semibold`}
                  >
                    <div className="shrink-0">{skill.icon}</div>
                    <span className="text-sm font-semibold tracking-wide">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
