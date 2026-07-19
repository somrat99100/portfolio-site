import SectionReveal from "@/components/SectionReveal";
import { experience } from "@/lib/data";
import { GraduationCap, Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-28">
      <div className="mx-auto max-w-3xl">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Experience</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Where the skills came from
          </h2>
        </SectionReveal>

        <div className="relative mt-16 pl-8">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-emerald via-azure to-transparent" />
          <div className="space-y-10">
            {experience.map((item, i) => {
              const Icon = item.type === "education" ? GraduationCap : Briefcase;
              return (
                <SectionReveal key={item.title + item.period} delay={i * 0.08}>
                  <div className="relative">
                    <span className="glass absolute -left-[42px] flex h-8 w-8 items-center justify-center rounded-full text-emerald">
                      <Icon size={15} />
                    </span>
                    <div className="glass card-hover rounded-2xl p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-semibold text-white">{item.title}</h3>
                        <span className="text-xs font-medium uppercase tracking-wide text-azure">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-emerald">{item.org}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                    </div>
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
