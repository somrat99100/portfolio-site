import SectionReveal from "@/components/SectionReveal";
import { Sprout, Cpu, GraduationCap, Users } from "lucide-react";

const pillars = [
  {
    icon: Sprout,
    title: "Agriculture Student",
    text: "Grounded in agricultural sciences, with a habit of solving problems methodically."
  },
  {
    icon: Cpu,
    title: "AI Enthusiast",
    text: "Uses ChatGPT, Gemini, Claude, and Perplexity daily to work faster without cutting corners."
  },
  {
    icon: GraduationCap,
    title: "Research Support",
    text: "Comfortable with SPSS, literature reviews, and structuring data for academic work."
  },
  {
    icon: Users,
    title: "Continuous Learner",
    text: "Adds a new tool or skill every quarter, from Excel dashboards to presentation design."
  }
];

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <span className="eyebrow">About</span>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            An agriculture student who builds digital systems on the side
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            I'm Mizanur, currently studying agriculture while working as a digital freelancer for
            clients across the US, UK, and Middle East. That combination shapes how I work: I
            approach every project, whether it's a pitch deck or a research dataset, the way I'd
            approach a field study, with patience, structure, and attention to detail. Outside of
            client work, I build tools for my own department and classmates, which keeps my AI and
            administrative skills sharp between paid projects.
          </p>
        </SectionReveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <SectionReveal key={p.title} delay={i * 0.08}>
              <div className="card-hover glass h-full rounded-2xl p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald/15 text-emerald">
                  <p.icon size={20} />
                </div>
                <h3 className="mt-4 font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
