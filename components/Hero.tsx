"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Instagram, Facebook } from "lucide-react";
import { profile, socialLinks } from "@/lib/data";

const iconMap: Record<string, any> = {
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
  facebook: Facebook
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-grid-glow pt-32 pb-20"
    >
      {/* floating ambient shapes */}
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-emerald/20 blur-3xl animate-float" />
      <div
        className="pointer-events-none absolute -right-16 bottom-10 h-96 w-96 rounded-full bg-azure/20 blur-3xl animate-float"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">{profile.title}</span>
          <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Helping Businesses Work{" "}
            <span className="gradient-text">Smarter with AI</span> &amp; Digital Solutions
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            I help businesses, researchers, and entrepreneurs save time through AI-powered
            virtual assistance, professional presentations, Canva designs, document formatting,
            Excel support, Google Workspace, and research assistance.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="btn-shimmer group flex items-center gap-2 rounded-full bg-emerald px-7 py-3 font-semibold text-primary shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Hire Me
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#portfolio"
              className="glass rounded-full px-7 py-3 font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              View Portfolio
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="flex items-center gap-2 rounded-full border border-white/10 px-7 py-3 font-semibold text-muted transition-colors hover:text-emerald"
            >
              <Download size={16} />
              Resume
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4">
            {socialLinks
              .filter((s) => iconMap[s.icon])
              .map((s) => {
                const Icon = iconMap[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-emerald/40 hover:text-emerald"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex h-[380px] w-[380px] items-center justify-center sm:h-[440px] sm:w-[440px]"
        >
          {/* Signature growth-ring motif: concentric arcs echoing both
              tree growth rings and a radial data/progress chart. */}
          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
            <circle cx="200" cy="200" r="170" fill="none" stroke="#1E293B" strokeWidth="1" />
            <circle cx="200" cy="200" r="140" fill="none" stroke="#1E293B" strokeWidth="1" />
            <circle cx="200" cy="200" r="110" fill="none" stroke="#1E293B" strokeWidth="1" />
            <circle
              cx="200"
              cy="200"
              r="170"
              fill="none"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="growth-ring-stroke"
              style={{ animationDelay: "0.2s" }}
            />
            <circle
              cx="200"
              cy="200"
              r="140"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="growth-ring-stroke"
              style={{ animationDelay: "0.6s" }}
            />
            <circle
              cx="200"
              cy="200"
              r="110"
              fill="none"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="4 10"
              className="animate-spin-slow origin-center"
            />
          </svg>

          <div className="glass relative flex h-52 w-52 items-center justify-center rounded-full shadow-glow sm:h-60 sm:w-60">
            <div className="flex h-[88%] w-[88%] items-center justify-center rounded-full bg-gradient-to-br from-emerald/25 to-azure/25 text-5xl font-bold text-white/80">
              MR
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
