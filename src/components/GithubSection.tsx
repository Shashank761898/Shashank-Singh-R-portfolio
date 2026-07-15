"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, FolderGit, Activity, ExternalLink, RefreshCw } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

interface GithubUserData {
  followers: number;
  following: number;
  public_repos: number;
  avatar_url: string;
}

export default function GithubSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  
  const [profile, setProfile] = useState<GithubUserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  // Monitor theme changes to update Github SVG parameters dynamically
  useEffect(() => {
    setIsDarkTheme(document.documentElement.classList.contains("dark"));

    const observer = new MutationObserver(() => {
      setIsDarkTheme(document.documentElement.classList.contains("dark"));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const fetchGithubData = async () => {
      try {
        const response = await fetch("https://api.github.com/users/Shashank761898");
        if (!response.ok) {
          throw new Error("Failed to fetch Github profile data");
        }
        const data = await response.json();
        setProfile({
          followers: data.followers,
          following: data.following,
          public_repos: data.public_repos,
          avatar_url: data.avatar_url,
        });
        setError(false);
      } catch (err) {
        console.error(err);
        setError(true);
        // Fallback stats
        setProfile({
          followers: 12,
          following: 15,
          public_repos: 3,
          avatar_url: "https://avatars.githubusercontent.com/u/120610368?v=4",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchGithubData();
  }, []);

  // Theme-specific colors for README SVGs
  const statsTheme = isDarkTheme
    ? "bg_color=1E293B&title_color=3B82F6&icon_color=8B5CF6&text_color=F8FAFC&border_color=2F3E56&hide_rank=false&show_icons=true"
    : "bg_color=FFFFFF&title_color=2563EB&icon_color=7C3AED&text_color=111827&border_color=E2E8F0&hide_rank=false&show_icons=true";

  const activityGraphTheme = isDarkTheme
    ? "bg_color=0F172A&color=3B82F6&line=8B5CF6&point=06B6D4&area=true&hide_border=true"
    : "bg_color=F8FAFC&color=2563EB&line=7C3AED&point=06B6D4&area=true&hide_border=true";

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.12, duration: 0.5 },
    }),
  };

  return (
    <section id="github" className="py-24 px-6 border-b border-border-theme bg-bg-theme relative" ref={containerRef}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.02)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight mb-4 text-text-theme">
            GitHub{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme neon-text-glow font-black">
              Activity
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Profile Card & Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Info & Live Profile Metrics */}
          <div className="lg:col-span-4 space-y-6">
            <motion.div
              custom={0}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="p-6 rounded-2xl border border-border-theme bg-card-theme/75 shadow-theme-glow backdrop-blur-md relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-2 h-full bg-gradient-to-b from-primary-theme to-accent-theme" />
              
              <div className="flex flex-col items-center text-center text-text-theme">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-primary-theme/50 p-1 mb-4 relative shadow-[0_0_15px_rgba(59,130,246,0.15)]">
                  {loading ? (
                    <div className="w-full h-full bg-zinc-400 animate-pulse rounded-full" />
                  ) : (
                    <Image
                      src={profile?.avatar_url || "https://avatars.githubusercontent.com/u/120610368?v=4"}
                      alt="Shashank Github Avatar"
                      fill
                      className="object-cover rounded-full"
                      unoptimized
                    />
                  )}
                </div>

                <h3 className="text-lg font-bold mb-1">Shashank Singh</h3>
                <a
                  href="https://github.com/Shashank761898"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-primary-theme font-semibold mb-6 flex items-center gap-1 hover:underline cursor-none"
                >
                  <span>@Shashank761898</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                {/* API Live counters */}
                <div className="grid grid-cols-3 gap-2 w-full pt-4 border-t border-border-theme">
                  <div className="flex flex-col items-center">
                    <Users className="w-4 h-4 text-primary-theme mb-1" />
                    <span className="font-mono text-sm font-extrabold">
                      {loading ? <RefreshCw className="w-3 h-3 animate-spin" /> : profile?.followers}
                    </span>
                    <span className="text-[10px] text-text-theme/50 uppercase tracking-wider font-bold">Followers</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <Users className="w-4 h-4 text-accent-theme mb-1" />
                    <span className="font-mono text-sm font-extrabold">
                      {loading ? <RefreshCw className="w-3 h-3 animate-spin" /> : profile?.following}
                    </span>
                    <span className="text-[10px] text-text-theme/50 uppercase tracking-wider font-bold">Following</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <FolderGit className="w-4 h-4 text-secondary-theme mb-1" />
                    <span className="font-mono text-sm font-extrabold">
                      {loading ? <RefreshCw className="w-3 h-3 animate-spin" /> : profile?.public_repos}
                    </span>
                    <span className="text-[10px] text-text-theme/50 uppercase tracking-wider font-bold">Repos</span>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* Sub-Card link out */}
            <motion.div
              custom={1}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="p-6 rounded-2xl border border-border-theme bg-card-theme/75 shadow-theme-glow backdrop-blur-md hover:border-primary-theme/40 hover:shadow-[0_0_15px_rgba(59,130,246,0.08)] transition-all group"
            >
              <a
                href="https://github.com/Shashank761898"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-text-theme cursor-none"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-primary-theme/10 border border-primary-theme/30 text-primary-theme group-hover:text-white group-hover:bg-primary-theme group-hover:border-transparent transition-all">
                    <FaGithub className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">Launch GitHub Profile</h4>
                    <p className="text-xs text-text-theme/55">Explore repos and source codes</p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-text-theme/40 group-hover:text-primary-theme transition-colors" />
              </a>
            </motion.div>
          </div>

          {/* Right panel: SVG Stats Dashboards */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Top Languages & Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Stats card */}
              <motion.div
                custom={2}
                variants={cardVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="p-5 rounded-2xl border border-border-theme bg-card-theme/75 shadow-theme-glow backdrop-blur-md overflow-hidden relative group hover:border-primary-theme/40 hover:shadow-[0_0_15px_rgba(59,130,246,0.08)] transition-colors"
              >
                <div className="flex items-center gap-2 mb-4 font-mono text-xs font-bold text-primary-theme uppercase tracking-wider">
                  <Activity className="w-4 h-4" />
                  <span>Profile Stats</span>
                </div>
                
                <div className="w-full flex justify-center">
                  <img
                    src={`https://github-readme-stats.vercel.app/api?username=Shashank761898&${statsTheme}`}
                    alt="Shashank GitHub Stats"
                    className="w-full h-auto filter brightness-95 contrast-105"
                    loading="lazy"
                  />
                </div>
              </motion.div>

              {/* Top Languages card */}
              <motion.div
                custom={3}
                variants={cardVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="p-5 rounded-2xl border border-border-theme bg-card-theme/75 shadow-theme-glow backdrop-blur-md overflow-hidden relative group hover:border-accent-theme/40 hover:shadow-[0_0_15px_rgba(139,92,246,0.08)] transition-colors"
              >
                <div className="flex items-center gap-2 mb-4 font-mono text-xs font-bold text-accent-theme uppercase tracking-wider">
                  <FolderGit className="w-4 h-4" />
                  <span>Top Languages</span>
                </div>

                <div className="w-full flex justify-center">
                  <img
                    src={`https://github-readme-stats.vercel.app/api/top-langs/?username=Shashank761898&layout=compact&${statsTheme}`}
                    alt="Shashank Top Languages"
                    className="w-full h-auto filter brightness-95 contrast-105"
                    loading="lazy"
                  />
                </div>
              </motion.div>

            </div>

            {/* Contribution Activity Graph */}
            <motion.div
              custom={4}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="p-5 rounded-2xl border border-border-theme bg-card-theme/75 shadow-theme-glow backdrop-blur-md overflow-hidden hover:border-primary-theme/40 hover:shadow-[0_0_15px_rgba(59,130,246,0.08)] transition-all"
            >
              <div className="flex items-center gap-2 mb-4 font-mono text-xs font-bold text-primary-theme uppercase tracking-wider">
                <Activity className="w-4 h-4" />
                <span>Weekly Contribution Graph</span>
              </div>
              
              <div className="w-full flex justify-center">
                <img
                  src={`https://github-readme-activity-graph.vercel.app/graph?username=Shashank761898&${activityGraphTheme}`}
                  alt="Shashank Contribution Graph"
                  className="w-full h-auto filter brightness-95"
                  loading="lazy"
                />
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
