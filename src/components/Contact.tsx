"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Sparkles } from "lucide-react";
import emailjs from "@emailjs/browser";
import confetti from "canvas-confetti";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus("loading");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.warn("EmailJS environment variables are missing. Falling back to default mailto client.");
      
      const mailtoLink = `mailto:shashanksinghrajput76@gmail.com?subject=${encodeURIComponent(
        formData.subject || "Portfolio Contact"
      )}&body=${encodeURIComponent(
        `Hi Shashank,\n\nMy name is ${formData.name} (${formData.email}).\n\n${formData.message}`
      )}`;
      
      setTimeout(() => {
        window.location.href = mailtoLink;
        setStatus("success");
        triggerConfetti();
        setFormData({ name: "", email: "", subject: "", message: "" });
      }, 800);
      return;
    }

    try {
      const result = await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current,
        publicKey
      );
      
      if (result.status === 200) {
        setStatus("success");
        triggerConfetti();
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error("Failed response from EmailJS API");
      }
    } catch (err: any) {
      console.error("EmailJS Error:", err);
      setStatus("error");
      setErrorMessage(err?.text || "An unexpected error occurred. Please try again.");
    }
  };

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#3B82F6", "#06B6D4", "#8B5CF6"],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#3B82F6", "#06B6D4", "#8B5CF6"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  };

  return (
    <section id="contact" className="py-24 px-6 relative" ref={containerRef}>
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
            Get In{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme neon-text-glow font-black">
              Touch
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left panel: Info & Social accounts */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="flex items-center gap-3 text-primary-theme font-mono text-sm font-bold tracking-widest uppercase">
              <Sparkles className="w-4 h-4 text-primary-theme" />
              <span>Contact Channels</span>
            </div>

            <p className="text-text-theme/75 leading-relaxed">
              Have a question or want to work together? Feel free to leave a message using the form, or reach out directly via email. I will get back to you as soon as possible!
            </p>

            {/* Channels list */}
            <div className="space-y-6">
              
              <div className="flex items-center gap-4 group">
                <div className="p-3.5 rounded-xl border border-border-theme bg-card-theme/80 text-primary-theme shadow-sm group-hover:border-primary-theme/30 transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-text-theme/50 uppercase tracking-widest block mb-0.5 font-bold">
                    Email
                  </span>
                  <a
                    href="mailto:shashanksinghrajput76@gmail.com"
                    className="text-sm font-semibold text-text-theme hover:text-primary-theme transition-colors cursor-none"
                  >
                    shashanksinghrajput76@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-xl border border-border-theme bg-card-theme/80 text-accent-theme shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-text-theme/50 uppercase tracking-widest block mb-0.5 font-bold">
                    Location
                  </span>
                  <span className="text-sm font-semibold text-text-theme">
                    Andhra Pradesh, India
                  </span>
                </div>
              </div>

            </div>

            {/* Note alert */}
            <div className="p-5 rounded-2xl border border-primary-theme/20 bg-primary-theme/5 backdrop-blur-md text-xs leading-relaxed text-text-theme/70">
              <span className="font-bold text-primary-theme block mb-1">💡 Transmission Note</span>
              Messages sent through this dashboard compile secure SSL headers. Fallback mailto triggers automatically if API keys are offline.
            </div>
          </motion.div>

          {/* Right panel: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-7"
          >
            <div className="p-6 md:p-8 rounded-2xl border border-border-theme bg-card-theme/75 shadow-theme-glow backdrop-blur-md text-text-theme relative">
              
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-xs font-mono font-bold text-text-theme/60 uppercase tracking-wider">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className="w-full px-4 py-3.5 rounded-xl border border-border-theme bg-card-theme/90 text-text-theme placeholder-text-theme/30 focus:outline-none focus:border-primary-theme focus:ring-2 focus:ring-primary-theme/10 transition-all text-sm font-medium shadow-sm cursor-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-xs font-mono font-bold text-text-theme/60 uppercase tracking-wider">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@gmail.com"
                      className="w-full px-4 py-3.5 rounded-xl border border-border-theme bg-card-theme/90 text-text-theme placeholder-text-theme/30 focus:outline-none focus:border-primary-theme focus:ring-2 focus:ring-primary-theme/10 transition-all text-sm font-medium shadow-sm cursor-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="text-xs font-mono font-bold text-text-theme/60 uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="General Inquiry / Project proposal"
                    className="w-full px-4 py-3.5 rounded-xl border border-border-theme bg-card-theme/90 text-text-theme placeholder-text-theme/30 focus:outline-none focus:border-primary-theme focus:ring-2 focus:ring-primary-theme/10 transition-all text-sm font-medium shadow-sm cursor-none"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-mono font-bold text-text-theme/60 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project, timeline, and requirements..."
                    className="w-full px-4 py-3.5 rounded-xl border border-border-theme bg-card-theme/90 text-text-theme placeholder-text-theme/30 focus:outline-none focus:border-primary-theme focus:ring-2 focus:ring-primary-theme/10 transition-all text-sm font-medium shadow-sm resize-none cursor-none"
                  />
                </div>

                {/* Status messages */}
                {status === "success" && (
                  <div className="flex items-center gap-2 text-green-500 font-medium text-sm p-4 rounded-xl border border-green-500/20 bg-green-500/5">
                    <CheckCircle className="w-5 h-5 shrink-0" />
                    <span>Message sent successfully! Confetti triggered.</span>
                  </div>
                )}

                {status === "error" && (
                  <div className="flex items-center gap-2 text-red-500 font-medium text-sm p-4 rounded-xl border border-red-500/20 bg-red-500/5">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>Error: {errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl bg-gradient-to-r from-primary-theme via-secondary-theme to-accent-theme text-white text-sm font-bold shadow-[0_4px_15px_rgba(59,130,246,0.15)] hover:scale-103 hover:shadow-[0_4px_25px_rgba(59,130,246,0.3)] disabled:opacity-50 transition-all duration-300 cursor-none"
                >
                  {status === "loading" ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

              </form>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

function RefreshCw(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <path d="M16 16h5v5" />
    </svg>
  );
}
