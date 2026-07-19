"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionReveal from "@/components/SectionReveal";
import { portfolioCategories, portfolioProjects } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export default function Portfolio() {
  const [active, setActive] = useState<(typeof portfolioCategories)[number]>("All");

  const filtered =
    active === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="relative px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Portfolio</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Recent work across research, design, and data
          </h2>
        </SectionReveal>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {portfolioCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active === cat
                  ? "bg-emerald text-primary"
                  : "glass text-muted hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="card-hover glass break-inside-avoid overflow-hidden rounded-2xl"
              >
                <div className="flex h-40 items-center justify-center bg-gradient-to-br from-emerald/15 to-azure/15 text-sm text-muted">
                  Project preview
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wide text-azure">
                    {project.category}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-white/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <button className="mt-5 flex items-center gap-1 text-sm font-semibold text-emerald transition-colors hover:text-white">
                    View Details
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
