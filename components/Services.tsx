"use client";

import SectionReveal from "@/components/SectionReveal";
import { services } from "@/lib/data";
import {
  Bot,
  LayoutTemplate,
  Palette,
  FileText,
  FileSpreadsheet,
  Cloud,
  Table,
  BarChart3,
  Search,
  Keyboard,
  FileOutput,
  Instagram,
  Check
} from "lucide-react";

const iconMap: Record<string, any> = {
  Bot,
  LayoutTemplate,
  Palette,
  FileText,
  FileSpreadsheet,
  Cloud,
  Table,
  BarChart3,
  Search,
  Keyboard,
  FileOutput,
  Instagram
};

export default function Services() {
  return (
    <section id="services" className="relative px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Services</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            One freelancer, twelve ways to save you time
          </h2>
          <p className="mt-4 text-lg text-muted">
            Pick a single service or bundle a few into a custom package built around your project.
          </p>
        </SectionReveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Bot;
            return (
              <SectionReveal key={service.title} delay={(i % 3) * 0.08}>
                <div className="card-hover glass flex h-full flex-col rounded-2xl p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald/20 to-azure/20 text-emerald">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">{service.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-white/70">
                        <Check size={15} className="mt-0.5 shrink-0 text-emerald" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="text-sm font-semibold text-azure">{service.price}</span>
                    <a
                      href={service.href}
                      className="text-sm font-semibold text-emerald transition-colors hover:text-white"
                    >
                      Learn More →
                    </a>
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
