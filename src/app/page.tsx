"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechCarousel from "@/components/TechCarousel";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Projects from "@/components/Projects";
import GithubSection from "@/components/GithubSection";
import ResumeSection from "@/components/ResumeSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// Load client-only components dynamically to prevent SSR hydration errors
const ThreeBg = dynamic(() => import("@/components/ThreeBg"), { ssr: false });

export default function Home() {
  return (
    <>
      {/* 3D background animation */}
      <ThreeBg />



      {/* Sticky navigation header */}
      <Navbar />

      <main className="flex-1 w-full relative z-10">
        {/* Landing bio & socials */}
        <Hero />

        {/* Rolling technology marquee */}
        <TechCarousel />

        {/* Overview & console simulation */}
        <About />

        {/* Rating cards & primary highlights */}
        <Skills />

        {/* Intern timeline tracker */}
        <Experience />

        {/* Credentials and validations */}
        <Certifications />

        {/* Showcases & detailed modal logs */}
        <Projects />

        {/* User live metrics & weekly progress graphs */}
        <GithubSection />

        {/* Glass CV previewer & downloads */}
        <ResumeSection />

        {/* EmailJS form trigger */}
        <Contact />
      </main>

      {/* Bottom section links & copyright info */}
      <Footer />
    </>
  );
}
