"use client";

import React, { useState, useEffect, useRef } from "react";
import { Menu, X, Sun, Moon, Laptop, Sparkles } from "lucide-react";

type ThemeMode = "dark" | "light" | "system";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [activeSection, setActiveSection] = useState("home");

  // Load and apply initial theme + handle startup hash routing
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as ThemeMode | null;
    const initialTheme: ThemeMode = savedTheme || "dark";
    applyTheme(initialTheme);

    // Disable browser auto-scrolling on load/refresh
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Always scroll to top on mount
    window.scrollTo(0, 0);

    // Map URL state to Home
    window.history.replaceState(null, "", "#home");
    setActiveSection("home");
  }, []);

  // Listener for OS system theme changes if theme is set to 'system'
  useEffect(() => {
    if (theme !== "system") return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      document.documentElement.classList.toggle("dark", e.matches);
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);
    return () => mediaQuery.removeEventListener("change", handleSystemThemeChange);
  }, [theme]);

  const applyTheme = (mode: ThemeMode) => {
    setTheme(mode);
    localStorage.setItem("theme", mode);

    let isDark = mode === "dark";
    if (mode === "system") {
      isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    document.documentElement.classList.toggle("dark", isDark);
  };

  const cycleTheme = () => {
    if (theme === "dark") {
      applyTheme("light");
    } else if (theme === "light") {
      applyTheme("system");
    } else {
      applyTheme("dark");
    }
  };

  // Scroll progress and section tracking
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Scroll Progress Bar
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((currentScrollY / totalScroll) * 100);
      }

      // Section highlight
      const sections = NAV_LINKS.map(link => link.href.substring(1));
      let currentSection = "home";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-4 bg-glass-bg border-b border-border-theme shadow-theme-glow backdrop-blur-md">
      {/* Scroll Progress Bar */}
      <div
        className="absolute top-0 left-0 h-1 bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="clickable flex items-center gap-2 font-mono text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme hover:scale-105 transition-transform"
        >
          <Sparkles className="w-5 h-5 text-secondary-theme animate-pulse" />
          <span>&lt;SSR /&gt;</span>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`clickable font-sans text-sm tracking-wide font-semibold transition-all relative py-1 hover:text-primary-theme ${
                activeSection === link.href.substring(1)
                  ? "text-primary-theme font-bold"
                  : "text-text-theme/70"
              }`}
            >
              {link.label}
              {activeSection === link.href.substring(1) && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary-theme to-accent-theme rounded" />
              )}
            </a>
          ))}

          {/* Theme Toggle Button */}
          <button
            onClick={cycleTheme}
            className="clickable p-2.5 rounded-xl border border-border-theme bg-card-theme/80 hover:bg-card-theme shadow-sm transition-all text-primary-theme hover:scale-105 active:scale-95 flex items-center gap-1.5"
            aria-label="Toggle Theme"
          >
            {theme === "dark" && <Moon className="w-4 h-4" />}
            {theme === "light" && <Sun className="w-4 h-4 animate-pulse" />}
            {theme === "system" && <Laptop className="w-4 h-4" />}
          </button>
        </nav>

        {/* Mobile Nav Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={cycleTheme}
            className="clickable p-2.5 rounded-xl border border-border-theme bg-card-theme/80 shadow-sm text-primary-theme flex items-center justify-center"
            aria-label="Toggle Theme"
          >
            {theme === "dark" && <Moon className="w-4 h-4" />}
            {theme === "light" && <Sun className="w-4 h-4" />}
            {theme === "system" && <Laptop className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="clickable p-2.5 rounded-xl border border-border-theme bg-card-theme/80 text-text-theme/80 flex items-center justify-center"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 border-b border-border-theme bg-bg-theme/95 backdrop-blur-lg shadow-2xl py-6 px-6 transition-all">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`clickable font-sans text-base font-semibold py-2 transition-all ${
                  activeSection === link.href.substring(1)
                    ? "text-primary-theme pl-2 border-l-2 border-primary-theme"
                    : "text-text-theme/70"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
