"use client";

import React from "react";
import { FaJava, FaReact, FaGitAlt, FaGithub, FaAws } from "react-icons/fa";
import { SiSpringboot, SiTailwindcss, SiMysql, SiJenkins, SiApachetomcat, SiPostman } from "react-icons/si";

interface TechItem {
  name: string;
  icon: React.ReactNode;
}

export default function TechCarousel() {
  const techs: TechItem[] = [
    { name: "Java", icon: <FaJava className="w-4 h-4 text-orange-500" /> },
    { name: "Spring Boot", icon: <SiSpringboot className="w-4 h-4 text-green-500" /> },
    { name: "MySQL", icon: <SiMysql className="w-4 h-4 text-blue-500" /> },
    { name: "React", icon: <FaReact className="w-4 h-4 text-cyan-500" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="w-4 h-4 text-teal-500" /> },
    { name: "Maven", icon: <span className="font-bold text-[10px] text-text-theme/50">MVN</span> },
    { name: "Git", icon: <FaGitAlt className="w-4 h-4 text-red-500" /> },
    { name: "GitHub", icon: <FaGithub className="w-4 h-4 text-text-theme" /> },
    { name: "Jenkins", icon: <SiJenkins className="w-4 h-4 text-red-400" /> },
    { name: "Tomcat", icon: <SiApachetomcat className="w-4 h-4 text-yellow-500" /> },
    { name: "AWS", icon: <FaAws className="w-4 h-4 text-orange-400" /> },
    { name: "Postman", icon: <SiPostman className="w-4 h-4 text-orange-500" /> },
  ];

  return (
    <div className="w-full py-6 border-y border-border-theme bg-card-theme/60 backdrop-blur-md overflow-hidden relative select-none z-10">
      {/* Gradients overlay to fade out sides */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg-theme to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg-theme to-transparent z-20 pointer-events-none" />

      <div className="flex w-max gap-12 animate-marquee whitespace-nowrap">
        {/* Render twice for seamless looping */}
        {[...techs, ...techs, ...techs].map((tech, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2.5 font-mono text-sm font-bold text-text-theme/60 hover:text-primary-theme hover:scale-105 transition-all"
          >
            {tech.icon}
            <span>{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
